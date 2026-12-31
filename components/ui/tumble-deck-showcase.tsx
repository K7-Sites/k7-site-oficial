"use client";

import * as React from "react";

/*
 * Tumble Deck Showcase: uma pilha de telas em pé, uma atrás da outra. A carta
 * da frente tomba para a frente sobre a borda inferior e deita no chão, o deck
 * avança e a próxima cai. Loop infinito nos dois sentidos.
 *
 * Portado do componente original (React + GSAP) para a stack do site sem
 * dependência nova: o único uso do GSAP era o ticker, trocado por
 * requestAnimationFrame com delta de tempo.
 *
 * Diferença intencional em relação ao original (UX): o original captura TODA
 * rolagem vertical sobre o deck com preventDefault. Como o deck é infinito,
 * isso prenderia a rolagem da página sem saída. Aqui:
 *  - rolagem horizontal (trackpad de lado / shift+roda) sempre folheia;
 *  - rolagem vertical só folheia depois que o visitante "ativa" o deck
 *    (clique, toque ou foco por teclado). Ao tirar o mouse, perder o foco ou
 *    apertar Esc, a rolagem volta para a página;
 *  - no toque, o deck usa touch-action: pan-y. O arrasto vertical rola a
 *    página e o arrasto horizontal folheia.
 */

export type TumbleCard = {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt?: string;
};

export type TumbleDeckShowcaseProps = {
  cards: TumbleCard[];
  /** Largura ÷ altura da carta. A imagem é recortada a partir do topo. */
  aspect?: number;
  /** Proporção usada quando o root tem menos de 620px de largura. */
  mobileAspect?: number;
  /** Deslocamento de roda/trackpad (px) para tombar uma carta. */
  scrollPerCard?: number;
  /** Quantas cartas em pé aparecem atrás da carta da frente. */
  depth?: number;
  /** Fração da largura do root ocupada pela carta (desktop / telas < 420px). */
  widthFraction?: number;
  mobileWidthFraction?: number;
  /** Altura máxima da carta como fração da altura do root. */
  heightFraction?: number;
  className?: string;
  ariaLabel?: string;
  labels?: Partial<TumbleDeckLabels>;
};

export type TumbleDeckLabels = {
  button: string;
  hintIdle: string;
  hintActive: string;
  item: string;
};

const defaultLabels: TumbleDeckLabels = {
  button: "Próximo mockup. Clique, arraste, role ou use as setas para folhear.",
  hintIdle: "Clique ou arraste para folhear",
  hintActive: "Role, arraste ou use as setas · Esc libera a página",
  item: "Mockup",
};

// #region pose
export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/** Módulo euclidiano: a carta k de um deck infinito mostra a imagem wrap(k, n). */
export const wrap = (k: number, n: number) => (n ? ((k % n) + n) % n : 0);

/** Ângulo da dobradiça (graus, rotateX) de uma carta `t` do caminho da queda. */
export function fallAngle(t: number): number {
  const u = clamp01(t);
  const land = 0.78;
  if (u <= land) {
    const k = u / land;
    return -90 * k * k * k;
  }
  const k = (u - land) / (1 - land);
  return -90 + 6 * Math.sin(Math.PI * k) * (1 - k);
}

/** Quanto o deck já avançou, em espaços de carta, na posição `pos`. */
export function deckAdvance(pos: number): number {
  const i = Math.floor(pos);
  const f = pos - i;
  const k = clamp01((f - 0.28) / 0.6);
  return i + k * k * (3 - 2 * k);
}

export type Pose = { angle: number; z: number; lift: number; opacity: number; flat: boolean };

/** Pose da carta virtual `k` com o deck na posição `pos`. */
export function cardPose(k: number, pos: number, depth: number): Pose {
  const t = pos - k;
  const lift = (k - Math.floor(pos) + 3) * 0.6;
  if (t >= 1) return { angle: -90, z: 0, lift, opacity: t < 3 ? 1 : 0, flat: true };
  if (t > 0) return { angle: fallAngle(t), z: 0, lift, opacity: 1, flat: false };
  const rel = k - deckAdvance(pos);
  const opacity = clamp01(depth + 1 - rel);
  return { angle: 0, z: -Math.max(rel, 0), lift: 0, opacity, flat: false };
}
// #endregion

export function TumbleDeckShowcase({
  cards,
  aspect = 1.5,
  mobileAspect,
  scrollPerCard = 240,
  depth = 5,
  widthFraction = 0.62,
  mobileWidthFraction = 0.8,
  heightFraction = 0.42,
  className,
  ariaLabel = "Mockups de sites",
  labels,
}: TumbleDeckShowcaseProps) {
  const l = { ...defaultLabels, ...labels };
  const rootRef = React.useRef<HTMLDivElement>(null);
  const sceneRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = React.useRef<(HTMLImageElement | null)[]>([]);
  const slotK = React.useRef<number[]>([]);
  const state = React.useRef({ pos: 0 });
  const geo = React.useRef({ h: 200, gap: 44 });
  const api = React.useRef<{ step: (dir: 1 | -1) => void }>({ step: () => {} });
  const dragged = React.useRef(false);
  const [engaged, setEngaged] = React.useState(false);
  const engagedRef = React.useRef(false);
  const [current, setCurrent] = React.useState(0);
  const n = cards.length;
  // Duas no chão, a que cai, a da frente, `depth` atrás e uma surgindo.
  const pool = n ? depth + 5 : 0;

  const engage = React.useCallback((on: boolean) => {
    engagedRef.current = on;
    setEngaged(on);
  }, []);

  const paint = React.useCallback(() => {
    const { pos } = state.current;
    const { gap } = geo.current;
    const base = Math.floor(pos) - 2;
    cardRefs.current.forEach((el, j) => {
      const img = imgRefs.current[j];
      if (!el || !img || j >= pool) return;
      const k = base + wrap(j - base, pool);
      if (slotK.current[j] !== k) {
        slotK.current[j] = k;
        const c = cards[wrap(k, n)];
        if (c.sizes) img.sizes = c.sizes;
        img.srcset = c.srcSet ?? "";
        img.src = c.src;
        img.alt = c.alt ?? "";
      }
      const p = cardPose(k, pos, depth);
      el.style.transform = `translate3d(0, ${-p.lift}px, ${p.z * gap}px) rotateX(${p.angle}deg)`;
      el.style.opacity = String(p.opacity);
      el.style.visibility = p.opacity > 0 ? "visible" : "hidden";
      const shade = p.flat ? 0.18 : (-p.angle / 90) * 0.18;
      el.style.setProperty("--td-shade", String(shade));
    });
  }, [depth, pool, cards, n]);

  React.useLayoutEffect(() => {
    slotK.current = [];
  }, [cards]);

  // Encaixe: a carta, o deck acima dela e a carta no chão cabem no root.
  React.useLayoutEffect(() => {
    const root = rootRef.current;
    const scene = sceneRef.current;
    if (!root || !scene) return;
    const fit = () => {
      const W0 = root.clientWidth;
      const H0 = root.clientHeight;
      const wFrac = W0 < 420 ? mobileWidthFraction : widthFraction;
      const ratio = W0 < 620 && mobileAspect ? mobileAspect : aspect;
      const h = Math.max(60, Math.min((W0 * wFrac) / ratio, H0 * heightFraction, 900));
      const w = h * ratio;
      const top = H0 / 2 - 0.62 * h;
      geo.current = { h, gap: 0.24 * h };
      scene.style.perspective = `${6 * h}px`;
      scene.style.perspectiveOrigin = `50% ${top - 1.66 * h}px`;
      root.style.setProperty("--td-w", `${w}px`);
      root.style.setProperty("--td-h", `${h}px`);
      root.style.setProperty("--td-top", `${top}px`);
      paint();
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(root);
    return () => ro.disconnect();
  }, [aspect, mobileAspect, paint, widthFraction, mobileWidthFraction, heightFraction]);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root || n === 0) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = state.current;
    let target = s.pos;
    let raf = 0;
    let last = 0;
    let idle: ReturnType<typeof setTimeout> | undefined;
    let acc = 0;

    const announce = () => setCurrent(wrap(Math.round(target), n));
    const follow = (now: number) => {
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60;
      last = now;
      s.pos += (target - s.pos) * (1 - Math.exp(-dt * 9));
      if (Math.abs(target - s.pos) < 2e-3) {
        s.pos = target;
        raf = 0;
        last = 0;
        paint();
        return;
      }
      paint();
      raf = requestAnimationFrame(follow);
    };
    const push = (to: number) => {
      // Um arremesso forte ainda passa carta por carta, sem pular o deck.
      target = Math.max(Math.round(s.pos) - 3, Math.min(Math.round(s.pos) + 3, to));
      if (reduce) {
        s.pos = target;
        paint();
      } else if (!raf) {
        raf = requestAnimationFrame(follow);
      }
    };
    const settle = (bias = 0) => {
      push(bias > 0 ? Math.floor(target + 0.7) : bias < 0 ? Math.ceil(target - 0.7) : Math.round(target));
      announce();
    };
    api.current.step = (dir) => {
      push(Math.round(target) + dir);
      announce();
    };

    const onWheel = (e: WheelEvent) => {
      const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      // Rolagem vertical sem o deck ativo é da página.
      if (!horizontal && !engagedRef.current) return;
      e.preventDefault();
      const scale = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? root.clientHeight : 1;
      const d = (horizontal ? e.deltaX : e.deltaY) * scale;
      if (reduce) {
        acc += d;
        while (Math.abs(acc) >= scrollPerCard) {
          const dir = Math.sign(acc);
          acc -= dir * scrollPerCard;
          push(target + dir);
        }
        announce();
        return;
      }
      push(target + d / scrollPerCard);
      clearTimeout(idle);
      idle = setTimeout(() => settle(Math.sign(d)), 140);
    };

    let drag: { id: number; x: number; y: number; travel: number; last: number; touch: boolean } | null = null;
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, travel: 0, last: 0, touch: e.pointerType !== "mouse" };
      dragged.current = false;
      clearTimeout(idle);
    };
    const onMove = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = drag.x - e.clientX;
      const dy = drag.y - e.clientY;
      drag.x = e.clientX;
      drag.y = e.clientY;
      // No toque, só o eixo horizontal folheia (o vertical é a rolagem da página).
      const d = drag.touch || Math.abs(dx) > Math.abs(dy) ? dx : dy;
      drag.travel += Math.abs(d);
      if (d) drag.last = Math.sign(d);
      if (drag.travel > 6 && !dragged.current) {
        dragged.current = true;
        root.setPointerCapture(e.pointerId);
      }
      // Arrastar para cima ou para a esquerda avança. Uma carta por altura de carta.
      if (dragged.current && !reduce) push(target + d / (geo.current.h * 1.1));
    };
    const onUp = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (dragged.current) {
        if (reduce) {
          push(Math.round(target) + (drag.last || 0));
          announce();
        } else settle(drag.last);
      }
      drag = null;
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === "mouse") engage(false);
    };

    root.addEventListener("wheel", onWheel, { passive: false });
    root.addEventListener("pointerdown", onDown);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerup", onUp);
    root.addEventListener("pointercancel", onUp);
    root.addEventListener("pointerleave", onLeave);
    paint();
    return () => {
      clearTimeout(idle);
      cancelAnimationFrame(raf);
      root.removeEventListener("wheel", onWheel);
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointercancel", onUp);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, [n, scrollPerCard, paint, engage]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      api.current.step(1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      api.current.step(-1);
    } else if (e.key === "Escape") {
      engage(false);
    }
  };

  return (
    <div role="region" aria-roledescription="carrossel" aria-label={ariaLabel} className="td-region" data-engaged={engaged ? "true" : undefined}>
    <div
      ref={rootRef}
      role="button"
      aria-label={l.button}
      tabIndex={0}
      onKeyDown={onKey}
      onFocus={() => engage(true)}
      onBlur={() => engage(false)}
      onClick={() => {
        engage(true);
        if (!dragged.current) api.current.step(1);
      }}
      className={["td-root", className].filter(Boolean).join(" ")}
    >
      <div ref={sceneRef} className="td-scene">
        {Array.from({ length: pool }, (_, j) => (
          <div
            key={j}
            ref={(el) => {
              cardRefs.current[j] = el;
            }}
            className="td-card"
          >
            {/* src/alt são definidos em paint() conforme o slot anda pelo deck. */}
            {/* eslint-disable-next-line @next/next/no-img-element -- slots reciclados trocam src em tempo de execução; srcset vem de getImageProps */}
            <img
              ref={(el) => {
                imgRefs.current[j] = el;
              }}
              alt=""
              width={720}
              height={Math.round(720 / aspect)}
              draggable={false}
              decoding="async"
            />
          </div>
        ))}
      </div>
    </div>
      <p className="td-hint" aria-hidden="true">
        {engaged ? l.hintActive : l.hintIdle}
      </p>
      <span className="sr-only" aria-live="polite">
        {`${l.item} ${current + 1} / ${n}${cards[current]?.alt ? `: ${cards[current].alt}` : ""}.`}
      </span>
    </div>
  );
}

export default TumbleDeckShowcase;

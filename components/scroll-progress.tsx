"use client";

import { useEffect, useRef } from "react";

/**
 * Barra fina de progresso de leitura no topo, na cor da marca.
 * As páginas do layout v3 (home, landing pages e nichos) já têm a própria
 * `.lp3-progress`; nelas esta barra fica oculta via CSS para não duplicar.
 */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      ref.current?.style.setProperty("--k7-scroll", String(ratio));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return <div ref={ref} className="k7-scroll-progress" aria-hidden="true" />;
}

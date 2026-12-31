"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode, RefObject } from "react";
import { useEffect, useRef, useState } from "react";
import { HeroLeadForm } from "@/components/hero-lead-form";
import { trackEvent } from "@/lib/analytics";
import type { Dict, Lang } from "./i18n";
import projectPrints from "./project-prints.json";
import { WhatsappWidget } from "./whatsapp-widget";

export const whatsappBase = "https://wa.me/5511992108602?text=";
export const reviewsUrl = "https://share.google/pDIhvdTpTxOyWEIOe";
const contactEmail = "k7sites@gmail.com";
const contactPhone = "(11) 99210-8602";
// URL oficial do Instagram da K7 (pode ser sobrescrita por NEXT_PUBLIC_K7_INSTAGRAM_URL na Vercel),
// exibida ao lado do Google no rodapé de todas as páginas.
const instagramUrl: string | null = process.env.NEXT_PUBLIC_K7_INSTAGRAM_URL || "https://www.instagram.com/k7_sites/";
export const LANG_KEY = "k7-lp-lang";

export type FaqItem = readonly [string, string];

export type LandingContent = {
  /** Caminho da página (ex.: "/site-para-advogados"), usado no CRM e na análise. */
  pagePath: string;
  dict: Record<Lang, Dict>;
  faq: Record<Lang, readonly FaqItem[]>;
  whatsappText: Record<Lang, string>;
  /** Contexto enviado ao CRM pelos formulários (produto e nicho). */
  leadContext?: { slug: string; product: string; niche: string };
  /** Projetos do nicho que aparecem primeiro no portfólio. */
  featuredProjects?: string[];
  /**
   * Seção de apresentação logo abaixo da hero (páginas de nicho): texto à esquerda e
   * mockup à direita. Quando existe, a hero mostra só o título e os botões.
   */
  intro?: {
    image?: string;
    screenshot?: string;
    alt: Record<Lang, string>;
    pill: Record<Lang, string>;
    title: Record<Lang, string>;
    muted: Record<Lang, string>;
    text: Record<Lang, string>;
    items: Record<Lang, readonly string[]>;
  };
};

type ProjectPrint = { width: number; height: number; slices: { src: string; height: number }[] };

export type Project = { id: string; label: string; labelEn: string; src: string; description: string; descriptionEn: string };

/** Portfólio exibido apenas como imagem (sem link externo): o visitante pode só ampliar. */
export const projects: Project[] = [
  { id: "informatica", label: "Site para loja de informática", labelEn: "Computer store website", src: "/projetos-k7/loja-informatica.webp", description: "Site de vendas para loja de computadores, com busca de produtos, banners de oferta, garantia, frete e atendimento direto com vendedor.", descriptionEn: "Sales website for a computer store, with product search, offer banners, warranty, shipping and direct contact with a salesperson." },
  { id: "ingles", label: "Site para curso de inglês", labelEn: "English school website", src: "/projetos-k7/curso-ingles.webp", description: "Site para escola de idiomas com chamada clara para encontrar o curso, apresentação dos idiomas e foco em matrículas.", descriptionEn: "Language school website with a clear call to find the right course, language presentation and a focus on enrollments." },
  { id: "higienizacao", label: "Higienização de estofados", labelEn: "Upholstery cleaning", src: "/projetos-k7/higienizacao-estofados.webp", description: "Página de serviços para higienização de estofados com comunicação objetiva, benefícios e solicitação de orçamento.", descriptionEn: "Upholstery cleaning service page with clear messaging, benefits and quote requests." },
  { id: "imobiliaria", label: "Site de imobiliária", labelEn: "Real estate agency website", src: "/projetos-k7/imobiliaria.webp", description: "Site de imobiliária com busca de imóveis por tipo, cidade e bairro, anúncio de imóveis e contato rápido pelo WhatsApp.", descriptionEn: "Real estate website with property search by type, city and neighborhood, property listing and fast WhatsApp contact." },
  { id: "restaurante", label: "Site para restaurante", labelEn: "Restaurant website", src: "/projetos-k7/restaurante.webp", description: "Site para restaurante com identidade visual marcante, cardápio do dia, avaliações, localização e pedido pelo WhatsApp.", descriptionEn: "Restaurant website with a strong visual identity, daily menu, reviews, location and ordering via WhatsApp." },
  { id: "smilo", label: "Smilo CRM Odontológico", labelEn: "Smilo dental CRM", src: "/projetos-k7/smilo.png", description: "Site institucional de software para clínicas odontológicas, com apresentação de módulos, agenda, prontuário, cobranças, planos e prova social.", descriptionEn: "Corporate website for dental clinic software, presenting modules, scheduling, records, billing, plans and social proof." },
  { id: "odontologia", label: "Laila Araújo Clinic", labelEn: "Laila Araújo Clinic", src: "/projetos-k7/laila-araujo-clinic.png", description: "Landing page odontológica com foco em posicionamento profissional, tratamentos e geração de novos contatos.", descriptionEn: "Dental landing page focused on professional positioning, treatments and generating new contacts." },
  { id: "cruzeiro", label: "Cruzeiro Esporte Clube + CRM", labelEn: "Cruzeiro Esporte Clube + CRM", src: "/projetos-k7/cruzeiro-crm.png", description: "Site institucional integrado a CRM, estruturado para conteúdo, relacionamento e operação digital do clube.", descriptionEn: "Corporate website integrated with a CRM, structured for content, relationships and the club's digital operation." },
  { id: "barbearia", label: "Barbearia", labelEn: "Barbershop", src: "/projetos-k7/barbearia.png", description: "Landing page para barbearia com apresentação dos serviços, posicionamento premium e chamadas diretas para agendamento.", descriptionEn: "Barbershop landing page presenting services, premium positioning and direct booking calls." },
  { id: "eletricista", label: "LS Climatização", labelEn: "LS Climatização", src: "/projetos-k7/ls-climatizacao.png", description: "Site de serviço local para climatização e elétrica, com oferta clara, confiança e contato rápido pelo WhatsApp.", descriptionEn: "Local service website for air conditioning and electrical work, with a clear offer, trust and fast WhatsApp contact." },
  { id: "advocacia", label: "Advocacia", labelEn: "Law firm", src: "/projetos-k7/advocacia.png", description: "Projeto institucional para advocacia com foco em autoridade, áreas de atuação, confiança e facilidade de contato.", descriptionEn: "Law firm website focused on authority, practice areas, trust and easy contact." },
  { id: "henriques-marques", label: "Henriques Marques Engenharia", labelEn: "Henriques Marques Engineering", src: "/projetos-k7/henriques-marques.webp", description: "Site de engenharia elétrica com áreas de atuação, obras realizadas, marcas atendidas e pedido de orçamento.", descriptionEn: "Electrical engineering website with service areas, completed projects, client brands and quote requests." },
  { id: "ns-clean", label: "NS Clean Lavanderia", labelEn: "NS Clean Laundry", src: "/projetos-k7/ns-clean.webp", description: "Site para lavanderia e higienização de estofados em Nova Serrana, com serviços, antes e depois, avaliações e pedido de orçamento.", descriptionEn: "Laundry and upholstery cleaning website in Nova Serrana, with services, before and after, reviews and quote requests." },
];

export const indicators = [{ value: 200, suffix: "+" }, { value: 40, suffix: "+" }, { value: 48, suffix: "h" }, { value: 100, suffix: "%" }];

export const pillarIcons = [
  "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm9 16-4-4",
  "M4 6h16M4 12h10M4 18h7",
  "M12 3l2.6 5.6L20 9.5l-4 4 1 5.5-5-2.8-5 2.8 1-5.5-4-4 5.4-.9L12 3Z",
  "M13 2 4 14h7l-1 8 9-12h-7l1-8Z",
  "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 17h2",
];

export const technologies = [
  ["Next.js", "/technologies/nextjs.svg"], ["TypeScript", "/technologies/typescript.svg"], ["JavaScript", "/technologies/javascript.svg"], ["Node.js", "/technologies/nodejs.svg"], ["PHP", "/technologies/php.svg"],
  ["CSS", "/technologies/css.svg"], ["Figma", "/technologies/figma.svg"], ["Vercel", "/technologies/vercel.svg"], ["Google", "/technologies/google.svg"], ["VS Code", "/technologies/visual-studio-code.svg"],
];

const anatomyWeights = [0.92, 0.86, 0.64, 0.8, 0.58];

/** Avaliações reais do Google, na ordem em que aparecem (as 4 primeiras são as escolhidas pelo Kassio). */
export const testimonials = [
  { name: "Quality higienização estofados", text: "Fez meu site e ficou muito mais muito bom. Rápido. Desempenho muito bom. Valor do serviço muito acessível, e otimo preço. Recomendo para quem quer um site profissional ou uma landingpag. Meu site antigo estava ate reprovado pela análise do google pagespeed. E esse novo site que foi criado por k7.sites esta aprovado e com boa reputação de nota. Kassio muito profissional. A melhor empresa que vi ate hoje com bom preço e qualidade superior. Top mesmo o trabalho. Obrigado" },
  { name: "Breno Miguel", text: "Superou as expectativas, muito bom o trabalho e muita dedicação, sucesso. 🙌" },
  { name: "Daniele Pedrosa", text: "Amei o site que criou pra mim! Exatamente da forma que solicitei. Excelente profissional!" },
  { name: "Dauler Lage", text: "O trabalho da K7 Sites na criação da landing page do Memorial da Nação Celeste superou todas as expectativas. O layout ficou extremamente moderno, limpo e profissional, capturando com perfeição a identidade do Cruzeiro. O uso das cores, tipografia e navegação transmite grande emoção e profissionalismo. A navegação pelo celular é fluida, rápida e intuitiva. A estrutura para contar histórias, destaques do mês e linha do tempo histórica foi muito bem pensada para engajar o torcedor. Excelente suporte, atenção aos detalhes e compromisso com o resultado final. Recomendo de olhos fechados o trabalho da K7 para quem busca sites e landing pages de alta qualidade!" },
  { name: "Kaio Santos", text: "Excelente experiência com a K7 Sites! Desde o primeiro contato, demonstraram profissionalismo, atenção aos detalhes e muita dedicação para entregar um resultado de qualidade. O atendimento foi muito bom e o trabalho superou minhas expectativas. Dá para perceber o cuidado e o compromisso em cada etapa. Recomendo muito para quem procura um serviço profissional, confiável e de qualidade!" },
  { name: "Beatriz Araújo", text: "Atendimento excelente. Criou minha página voltada para odontologia e hoje prospecto ainda mais clientes através dela. Obrigada." },
  { name: "Alexandre Do Nascimento Ribeiro Pizatto", text: "Se pudesse dava nota 1000 pra vocês! Superaram minhas expectativas em todos sentidos, custei pra achar mas finalmente achei uma empresa séria!! Sucesso sempre." },
  { name: "Gabriel Rodrigues Da Luz", text: "Excelente trabalho, atendeu a demanda e me deu sugestões que foram eficazes no meu negócio." },
  { name: "Kaique Júnior Macedo", text: "Excelente experiência, criaram o site da minha lavanderia. Ótimos profissionais, só tenho a agradecer, Deus abençoe vocês." },
];

function UserIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="4" fill="currentColor" /><path d="M4.5 20.5c.8-4 3.9-6.3 7.5-6.3s6.7 2.3 7.5 6.3" fill="currentColor" /></svg>;
}

function ReviewCard({ item, t }: { item: (typeof testimonials)[number]; t: Dict["reviews"] }) {
  return <article className="lp3-review">
    <span className="lp3-stars" aria-label={t.stars}>★★★★★</span>
    <p lang="pt-BR">“{item.text}”</p>
    <footer><span className="lp3-avatar" aria-hidden="true"><UserIcon /></span><div><a href={reviewsUrl} target="_blank" rel="noreferrer">{item.name}</a><small>{t.source}</small></div></footer>
  </article>;
}

/**
 * Carrossel de avaliações sem rolagem automática: setas no desktop e arrastar
 * com o dedo no celular (rolagem nativa com scroll-snap, acessível por teclado).
 */
export function ReviewsSlider({ t }: { t: Dict["reviews"] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => setEdges({ start: track.scrollLeft <= 4, end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 4 });
    update();
    track.addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { track.removeEventListener("scroll", update); removeEventListener("resize", update); };
  }, []);
  const go = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 20 : track.clientWidth * .8;
    track.scrollBy({ left: direction * step, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };
  return <div className="lp3-reviews-slider">
    <ul className="lp3-reviews" ref={trackRef} aria-label={t.region}>
      {testimonials.map(item => <li key={item.name}><ReviewCard item={item} t={t} /></li>)}
    </ul>
    <div className="lp3-reviews-nav">
      <button type="button" aria-label={t.prev} onClick={() => go(-1)} disabled={edges.start}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
      <button type="button" aria-label={t.next} onClick={() => go(1)} disabled={edges.end}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
    </div>
  </div>;
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Arrow() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function Check() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.2 4L19 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function Star() {
  return <span className="lp3-star" aria-hidden="true">✦</span>;
}

function FlagBR() {
  return <svg className="lp3-flag" viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" rx="10" fill="#009c3b" /><path d="M14 3.2 24.6 10 14 16.8 3.4 10Z" fill="#ffdf00" /><circle cx="14" cy="10" r="4.2" fill="#002776" /></svg>;
}

function FlagUS() {
  return <svg className="lp3-flag" viewBox="0 0 28 20" aria-hidden="true"><defs><clipPath id="lp3-us"><rect width="28" height="20" rx="10" /></clipPath></defs><g clipPath="url(#lp3-us)"><rect width="28" height="20" fill="#fff" />{[0, 2, 4, 6, 8, 10, 12].map(i => <rect key={i} y={i * 20 / 13} width="28" height={20 / 13} fill="#b22234" />)}<rect width="12" height={20 * 7 / 13} fill="#3c3b6e" /></g></svg>;
}

export function Pill({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={light ? "lp3-pill is-light" : "lp3-pill"}><Star />{children}</p>;
}

export function Cta({ children, location, onOpen, variant = "primary" }: { children: string; location: string; onOpen: () => void; variant?: "primary" | "dark" }) {
  return <button type="button" className={"lp3-btn lp3-shiny lp3-btn-" + variant} onClick={() => {
    trackEvent("click_cta_service", { page_path: window.location.pathname, button_location: location, link_text: children });
    onOpen();
  }}><span className="lp3-btn-label">{children}</span><i aria-hidden="true"><Arrow /></i></button>;
}

/** Eyebrow da hero: digita e apaga os nichos, com cursor piscando. */
export function NicheTypewriter({ t }: { t: Dict["hero"] }) {
  const niches = t.niches;
  const [text, setText] = useState(niches[0]);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let index = 0;
    let chars = niches[0].length;
    let deleting = true;
    let timer = 0;
    const tick = () => {
      const word = niches[index];
      let delay: number;
      if (deleting) {
        chars -= 1;
        delay = 45;
        if (chars <= 0) { chars = 0; deleting = false; index = (index + 1) % niches.length; delay = 320; }
      } else {
        chars += 1;
        delay = 85;
        if (chars >= word.length) { chars = word.length; deleting = true; delay = 1900; }
      }
      setText(niches[index].slice(0, chars));
      timer = window.setTimeout(tick, delay);
    };
    timer = window.setTimeout(tick, 2200);
    return () => window.clearTimeout(timer);
  }, [niches]);
  return <><span className="lp3-sr">{t.srNiches}</span><span aria-hidden="true">{t.eyebrow} <b>{text}</b><i className="lp3-caret" /></span></>;
}

/**
 * Título principal com efeito de digitação feito só com CSS.
 * Todas as letras já vêm no HTML (SEO) e ocupam o espaço final desde o início
 * (sem CLS): a animação apenas revela cada letra em sequência, com cursor azul
 * que acompanha a digitação e some ao terminar. Leitores de tela recebem o
 * título inteiro pelo aria-label, e em prefers-reduced-motion o título já
 * aparece pronto (as animações são desligadas no bloco de movimento reduzido).
 */
export function TypedTitle({ id, parts }: { id?: string; parts: readonly { text: string; className: string }[] }) {
  const full = parts.map(part => part.text).join(" ");
  const total = parts.reduce((sum, part) => sum + Array.from(part.text).length, 0);
  // ~40–55 ms por letra; títulos longos aceleram um pouco para não passar de ~3 s.
  const speed = Math.round(Math.min(55, Math.max(30, 3000 / Math.max(total, 1))));
  let index = 0;
  return <h1 id={id} className="lp3-typed" aria-label={full} style={{ "--lp3-type-speed": `${speed}ms` } as CSSProperties}>
    {parts.map((part, partIndex) => <span key={partIndex}>
      {partIndex > 0 && " "}
      <span className={part.className}>{Array.from(part.text).map((char, charIndex) => {
        const i = index++;
        return <span key={charIndex} className={i === total - 1 ? "lp3-ch is-last" : "lp3-ch"} style={{ "--i": i } as CSSProperties}>{char}</span>;
      })}</span>
    </span>)}
  </h1>;
}

/** Contador que termina exatamente no valor final; rótulo acessível fixo. */
export function Counter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    setCurrent(0);
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min((now - start) / 1400, 1);
        setCurrent(Math.round(value * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }, { threshold: .4 });
    observer.observe(el);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [value]);
  return <article className="lp3-indicator lp3-reveal" ref={ref} aria-label={`${value}${suffix} ${label}`}>
    <strong aria-hidden="true">{current}<span>{suffix}</span></strong>
    <p aria-hidden="true">{label}</p>
  </article>;
}

/** Faixa infinita: a primeira cópia é acessível; a segunda só fecha o loop visual (fora do leitor de tela e do Tab).*/
export function Marquee({ children, direction = "left", duration = 48, className = "" }: { children: ReactNode; direction?: "left" | "right"; duration?: number; className?: string }) {
  // A cópia que fecha o loop fica fora do leitor de tela e do Tab, mas continua
  // respondendo ao mouse/toque (com `inert` os cards copiados não tinham hover nem clique).
  const cloneRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    cloneRef.current?.querySelectorAll<HTMLElement>("a, button, input, select, textarea, [tabindex]").forEach(el => el.setAttribute("tabindex", "-1"));
  });
  return <div className={"lp3-marquee " + className} style={{ "--lp3-duration": duration + "s" } as CSSProperties}>
    <div className={"lp3-marquee-track is-" + direction}>
      <div className="lp3-marquee-group">{children}</div>
      <div className="lp3-marquee-group" aria-hidden="true" ref={cloneRef}>{children}</div>
    </div>
  </div>;
}

export function ProjectCard({ project, onZoom, t, lang }: { project: Project; onZoom: (project: Project) => void; t: Dict["portfolio"]; lang: Lang }) {
  const label = lang === "en" ? project.labelEn : project.label;
  // O card inteiro abre o modal; o selo "Ver projeto" fica só como indicação visual.
  return <article className="lp3-project">
    <button type="button" className="lp3-project-open" onClick={() => onZoom(project)} aria-label={t.zoomAria + " " + label}>
      <span className="lp3-browser" aria-hidden="true"><span><i /><i /><i /></span></span>
      <span className="lp3-project-shot">
        <Image src={project.src} alt={t.preview + " " + label} fill sizes="(max-width: 620px) 82vw, 460px" />
        <span className="lp3-zoom" aria-hidden="true">{t.zoom} <Arrow /></span>
      </span>
      <span className="lp3-project-name">{label}</span>
    </button>
  </article>;
}

/**
 * Modal do portfólio: nome do projeto e o print da página inteira, em largura total,
 * com rolagem manual. O print vem fatiado (scripts/project-print.mjs) para respeitar o
 * limite de altura do WebP/AVIF e não estourar a memória do celular; as fatias seguintes
 * carregam sob demanda. Projetos ainda sem print completo mostram a imagem do card.
 */
export function ProjectViewer({ project, dialogRef, onClose, t, lang }: { project: Project | null; dialogRef: RefObject<HTMLDialogElement | null>; onClose: () => void; t: Dict["portfolio"]; lang: Lang }) {
  const label = project ? (lang === "en" ? project.labelEn : project.label) : t.pill;
  const print = project ? (projectPrints as Record<string, ProjectPrint>)[project.id] : undefined;
  return <dialog ref={dialogRef} className="lp3-dialog lp3-lightbox" aria-label={label} onClose={onClose}>
    {project && <div className="lp3-lightbox-inner">
      <header className="lp3-lightbox-head">
        <strong>{label}</strong>
        <button type="button" className="lp3-dialog-close" aria-label={t.close} onClick={() => dialogRef.current?.close()}>×</button>
      </header>
      <div className="lp3-lightbox-scroll" key={project.id}>
        {print
          ? print.slices.map((slice, index) => <Image key={slice.src} src={slice.src} alt={index === 0 ? t.previewBig + " " + label : ""} width={print.width} height={slice.height} sizes="(max-width: 1100px) 100vw, 1100px" loading={index === 0 ? "eager" : "lazy"} />)
          : <div className="lp3-lightbox-shot"><Image src={project.src} alt={t.previewBig + " " + label} fill sizes="(max-width: 1100px) 100vw, 1100px" /></div>}
      </div>
    </div>}
  </dialog>;
}

/** Seletor de idioma (PT/EN) do topo. */
export function LangSwitch({ lang, onChange, label }: { lang: Lang; onChange: (lang: Lang) => void; label: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDoc = (event: MouseEvent) => { if (!ref.current?.contains(event.target as Node)) setOpen(false); };
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, [open]);
  const options: [Lang, string, ReactNode][] = [["pt", "Português", <FlagBR key="br" />], ["en", "English", <FlagUS key="us" />]];
  return <div className="lp3-lang" ref={ref}>
    <button type="button" className="lp3-lang-btn" aria-haspopup="true" aria-expanded={open} aria-label={label + ": " + (lang === "pt" ? "Português" : "English")} onClick={() => setOpen(v => !v)}>
      {lang === "pt" ? <FlagBR /> : <FlagUS />}
      <svg className="lp3-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>
    {open && <ul className="lp3-lang-menu" aria-label={label}>
      {options.map(([value, name, flag]) => <li key={value}>
        <button type="button" lang={value === "pt" ? "pt-BR" : "en"} aria-current={lang === value ? "true" : undefined} onClick={() => { onChange(value); setOpen(false); }}>{flag}<span>{name}</span>{lang === value && <Check />}</button>
      </li>)}
    </ul>}
  </div>;
}

export function Footer({ t, cta, onOpen }: { t: Dict["footer"]; cta: string; onOpen: () => void }) {
  return <footer className="lp3-footer" aria-label={t.aria}>
    <div className="lp3-footer-card">
      <div className="lp3-footer-grid">
        <div className="lp3-footer-brand">
          <a href="#inicio" aria-label={t.top}><Image src="/k7-preloader-logo.png" alt="K7 Sites" width={84} height={87} /></a>
          <p>{t.tagline}</p>
          <div className="lp3-footer-social">
            {instagramUrl && <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label={t.instagram}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" /></svg></a>}
            <a href={reviewsUrl} target="_blank" rel="noreferrer" aria-label={t.google}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 12.2c0-.6-.1-1.2-.2-1.8H12v3.4h4.8a4.2 4.2 0 0 1-1.8 2.7v2.2h2.9c1.7-1.6 2.6-3.9 2.6-6.5ZM12 21c2.4 0 4.5-.8 5.9-2.2L15 16.5c-.8.5-1.8.9-3 .9-2.3 0-4.3-1.6-5-3.7H4v2.3A9 9 0 0 0 12 21Zm-5-7.3a5.4 5.4 0 0 1 0-3.4V8H4a9 9 0 0 0 0 8l3-2.3ZM12 6.6c1.3 0 2.5.5 3.4 1.3L18 5.4A9 9 0 0 0 4 8l3 2.3c.7-2.1 2.7-3.7 5-3.7Z" fill="currentColor" /></svg></a>
          </div>
        </div>
        <nav aria-label={t.nav}><p className="lp3-footer-title">{t.nav}</p>{t.navLinks.map(([label, href]) => href.startsWith("#") ? <a key={label} href={href}>{label}</a> : <Link key={label} href={href}>{label}</Link>)}</nav>
        <nav aria-label={t.services}><p className="lp3-footer-title">{t.services}</p>{t.serviceLinks.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}</nav>
        <div className="lp3-footer-contact">
          <p className="lp3-footer-title">{t.contact}</p>
          <a href={"mailto:" + contactEmail}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.7" /><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.7" /></svg>{contactEmail}</a>
          <a href="https://wa.me/5511992108602" target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>{contactPhone}</a>
          <Cta location="footer" onOpen={onOpen} variant="dark">{cta}</Cta>
        </div>
      </div>
      <div className="lp3-footer-bottom">
        <span>© {new Date().getFullYear()} K7 Sites. {t.rights}</span>
        <div>{t.legal.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}<button type="button" onClick={() => window.dispatchEvent(new Event("k7:reopen-consent"))}>{t.consent}</button></div>
      </div>
    </div>
  </footer>;
}

/**
 * Comportamento comum das páginas no layout v3 (landing pages, nichos e home):
 * idioma PT/EN, revelação no scroll, fechamento dos diálogos pelo backdrop,
 * header que some ao rolar, barra de progresso e eventos de scroll.
 */
export function useLp3Page(refs: RefObject<HTMLDialogElement | null>[]) {
  const [lang, setLang] = useState<Lang>("pt");
  const [pastHero, setPastHero] = useState(false);
  const sentScroll = useRef({ half: false, almost: false });
  const dialogRefs = useRef(refs);

  const changeLang = (next: Lang) => {
    setLang(next);
    try { localStorage.setItem(LANG_KEY, next); } catch { /* armazenamento indisponível */ }
    trackEvent("change_language", { page_path: window.location.pathname, language: next });
  };

  useEffect(() => {
    // Restaura a preferência após a hidratação (o HTML do servidor é sempre pt-BR).
    const frame = requestAnimationFrame(() => {
      try { if (localStorage.getItem(LANG_KEY) === "en") setLang("en"); } catch { /* armazenamento indisponível */ }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    return () => { document.documentElement.lang = "pt-BR"; };
  }, [lang]);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: .14, rootMargin: "0px 0px -6% 0px" });
    document.querySelectorAll(".lp3-reveal").forEach(el => observer.observe(el));

    // Clique no backdrop fecha os diálogos (Esc e botão × já são nativos/visíveis).
    const dialogs = dialogRefs.current.map(ref => ref.current).filter((d): d is HTMLDialogElement => Boolean(d));
    const onBackdrop = (event: MouseEvent) => { const target = event.target; if (target instanceof HTMLDialogElement) target.close(); };
    dialogs.forEach(dialog => dialog.addEventListener("click", onBackdrop));

    let lastY = scrollY;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      const ratio = max > 0 ? y / max : 0;
      document.documentElement.style.setProperty("--lp3-scroll", String(ratio));
      document.body.classList.toggle("lp3-scrolled", y > 40);
      const past = y > innerHeight * .75;
      document.body.classList.toggle("lp3-past-hero", past);
      setPastHero(past);
      document.body.classList.toggle("lp3-header-hidden", y > 320 && y > lastY + 4);
      if (y < lastY - 4) document.body.classList.remove("lp3-header-hidden");
      lastY = y;
      if (!sentScroll.current.half && ratio >= .5) { sentScroll.current.half = true; trackEvent("scroll_50", { page_path: location.pathname }); }
      if (!sentScroll.current.almost && ratio >= .9) { sentScroll.current.almost = true; trackEvent("scroll_90", { page_path: location.pathname }); }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      observer.disconnect();
      dialogs.forEach(dialog => dialog.removeEventListener("click", onBackdrop));
      removeEventListener("scroll", onScroll);
      document.body.classList.remove("lp3-scrolled", "lp3-header-hidden", "lp3-past-hero");
    };
  }, []);

  return { lang, changeLang, pastHero };
}

export function LandingTemplate({ content }: { content: LandingContent }) {
  const { dict, pagePath, leadContext, featuredProjects = [], intro } = content;
  const contactDialogRef = useRef<HTMLDialogElement>(null);
  const projectDialogRef = useRef<HTMLDialogElement>(null);
  const { lang, changeLang, pastHero } = useLp3Page([contactDialogRef, projectDialogRef]);
  const t = dict[lang];
  const faqList = content.faq[lang];
  const faqPt = content.faq.pt;
  const whatsapp = whatsappBase + encodeURIComponent(content.whatsappText[lang]);
  const ordered = [...projects.filter(p => featuredProjects.includes(p.id)), ...projects.filter(p => !featuredProjects.includes(p.id))];
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState<Project | null>(null);

  const openContactDialog = () => {
    setMenuOpen(false);
    contactDialogRef.current?.showModal();
  };
  const openProject = (project: Project) => {
    setZoomed(project);
    projectDialogRef.current?.showModal();
    trackEvent("project_zoom", { page_path: window.location.pathname, project: project.label });
  };

  const closeMenu = () => setMenuOpen(false);
  const levelClass = (index: number) => anatomyWeights[index] >= .75 ? "is-high" : "is-mid";

  return <>
    <main className="lp3-page" id="inicio">
      <dialog ref={contactDialogRef} className="lp3-dialog" aria-label={t.form.modalAria}>
        <div className="lp3-dialog-inner">
          <button type="button" className="lp3-dialog-close" aria-label={t.form.modalClose} onClick={() => contactDialogRef.current?.close()}>×</button>
          <HeroLeadForm placement="lp-modal" locale={lang} leadContext={leadContext} copy={{ kicker: t.form.cardKicker, title: t.form.cardTitle, description: "", submitLabel: t.form.submit }} />
        </div>
      </dialog>

      <ProjectViewer project={zoomed} dialogRef={projectDialogRef} onClose={() => setZoomed(null)} t={t.portfolio} lang={lang} />

      <div className="lp3-progress" aria-hidden="true" />

      <header className="lp3-header">
        <a className="lp3-brand" href="#inicio" aria-label={t.homeAria}><Image src="/k7-preloader-logo.png" alt="K7 Sites" width={110} height={114} priority /></a>
        <nav id="lp3-nav" className={menuOpen ? "lp3-nav is-open" : "lp3-nav"} aria-label={t.navAria}>
          <a href="#portfolio" onClick={closeMenu}>{t.nav.portfolio}</a>
          <a href="#investimento" onClick={closeMenu}>{t.nav.plans}</a>
          <a href="#processo" onClick={closeMenu}>{t.nav.method}</a>
          <a href="#sobre" onClick={closeMenu}>{t.nav.about}</a>
          <a href="#depoimentos" onClick={closeMenu}>{t.nav.reviews}</a>
          <a href="#faq" onClick={closeMenu}>{t.nav.faq}</a>
        </nav>
        <LangSwitch lang={lang} onChange={changeLang} label={t.langLabel} />
        <Cta location="header" onOpen={openContactDialog}>{t.cta}</Cta>
        <button className={menuOpen ? "lp3-menu is-open" : "lp3-menu"} type="button" aria-label={menuOpen ? t.menuClose : t.menuOpen} aria-expanded={menuOpen} aria-controls="lp3-nav" onClick={() => setMenuOpen(v => !v)}><span /><span /></button>
      </header>

      {/* HERO — fica fixa enquanto o portfólio sobe por cima (efeito cortina) */}
      <section className="lp3-hero" aria-labelledby="lp3-hero-title">
        <div className="lp3-hero-grid" aria-hidden="true" />
        <div className="lp3-hero-glow" aria-hidden="true" />
        <div className="lp3-towers is-left" aria-hidden="true"><div className="lp3-tower t1" /><div className="lp3-tower t2" /></div>
        <div className="lp3-towers is-right" aria-hidden="true"><div className="lp3-tower t2" /><div className="lp3-tower t1" /></div>
        <div className="lp3-hero-content">
          <p className="lp3-hero-eyebrow lp3-anim-down"><span className="lp3-dot" aria-hidden="true" /><NicheTypewriter t={t.hero} key={lang} /></p>
          <TypedTitle key={lang} id="lp3-hero-title" parts={[{ text: t.hero.l1, className: "lp3-line" }, { text: t.hero.l2, className: "lp3-line" }, { text: t.hero.l3, className: "lp3-muted" }]} />
          {!intro && <p className="lp3-hero-text lp3-anim-up" style={{ animationDelay: "240ms" }}>{t.hero.text}</p>}
          <div className="lp3-hero-actions lp3-anim-up" style={{ animationDelay: "360ms" }}>
            <Cta location="hero" onOpen={openContactDialog}>{t.cta}</Cta>
            <a className="lp3-btn lp3-btn-ghost" href="#portfolio"><span className="lp3-btn-label">{t.hero.secondary}</span><i aria-hidden="true"><Arrow /></i></a>
          </div>
        </div>
      </section>

      <div className="lp3-stack">
        {/* APRESENTAÇÃO DO NICHO — texto à esquerda e mockup à direita */}
        {intro && <section className="lp3-section lp3-white lp3-curtain lp3-intro" aria-labelledby="lp3-intro-title">
          <div className="lp3-wrap lp3-intro-grid">
            <div className="lp3-intro-copy lp3-reveal">
              <Pill light>{intro.pill[lang]}</Pill>
              <h2 id="lp3-intro-title">{intro.title[lang]} <span className="lp3-muted">{intro.muted[lang]}</span></h2>
              <p>{intro.text[lang]}</p>
              <ul>{intro.items[lang].map(item => <li key={item}><Check />{item}</li>)}</ul>
              <Cta location="intro" onOpen={openContactDialog}>{t.cta}</Cta>
            </div>
            <figure className="lp3-intro-mockup lp3-reveal" style={{ "--d": "120ms" } as CSSProperties}>
              {intro.image
                ? <Image src={intro.image} alt={intro.alt[lang]} width={1536} height={1024} sizes="(max-width: 860px) 92vw, 52vw" />
                : intro.screenshot && <div className="lp3-laptop"><div className="lp3-laptop-screen"><Image src={intro.screenshot} alt={intro.alt[lang]} width={1200} height={630} sizes="(max-width: 860px) 84vw, 46vw" /></div><div className="lp3-laptop-base" aria-hidden="true" /></div>}
            </figure>
          </div>
        </section>}

        {/* PORTFÓLIO */}
        <section className={intro ? "lp3-section lp3-white" : "lp3-section lp3-white lp3-curtain"} id="portfolio" aria-labelledby="lp3-portfolio-title">
          <div className="lp3-wrap lp3-split-head">
            <div className="lp3-reveal"><Pill light>{t.portfolio.pill}</Pill><h2 id="lp3-portfolio-title">{t.portfolio.title} <span className="lp3-muted">{t.portfolio.muted}</span></h2></div>
            <p className="lp3-reveal" style={{ "--d": "120ms" } as CSSProperties}>{t.portfolio.text}</p>
          </div>
          <div className="lp3-portfolio lp3-reveal">
            <Marquee direction="left" duration={56}>{ordered.slice(0, 6).map(project => <ProjectCard project={project} onZoom={openProject} t={t.portfolio} lang={lang} key={project.id} />)}</Marquee>
            <Marquee direction="right" duration={60}>{ordered.slice(6).map(project => <ProjectCard project={project} onZoom={openProject} t={t.portfolio} lang={lang} key={project.id} />)}</Marquee>
          </div>
        </section>

        {/* INDICADORES */}
        <section className="lp3-section lp3-dark" aria-labelledby="lp3-numbers-title">
          <div className="lp3-wrap">
            <div className="lp3-center-head lp3-reveal"><Pill>{t.numbers.pill}</Pill><h2 id="lp3-numbers-title">{t.numbers.title} <span className="lp3-muted">{t.numbers.muted}</span></h2></div>
            <div className="lp3-indicators">{indicators.map((item, index) => <Counter {...item} label={t.numbers.items[index]} key={item.value} />)}</div>
          </div>
        </section>

        {/* FAIXA DE DIFERENCIAIS */}
        <section className="lp3-strip" aria-label={t.stripAria}>
          <Marquee duration={36}>{t.strip.map(item => <span className="lp3-strip-item" key={item}><Star />{item}</span>)}</Marquee>
        </section>

        {/* SERVIÇOS */}
        <section className="lp3-section lp3-ice" id="investimento" aria-labelledby="lp3-plans-title">
          <div className="lp3-wrap">
            <div className="lp3-center-head lp3-reveal"><Pill light>{t.plans.pill}</Pill><h2 id="lp3-plans-title">{t.plans.title} <span className="lp3-muted">{t.plans.muted}</span></h2><p>{t.plans.text}</p></div>
            <div className="lp3-plans">{t.plans.cards.map((plan, index) => {
              const featured = index === 0;
              return <article className={featured ? "lp3-plan is-featured lp3-reveal" : "lp3-plan lp3-reveal"} style={{ "--d": index * 90 + "ms" } as CSSProperties} key={index}>
                {plan.badge && <span className="lp3-plan-badge">{plan.badge}</span>}
                <h3>{plan.name}</h3>
                <p className="lp3-plan-desc">{plan.description}</p>
                <ul>{plan.items.map(item => <li key={item}><Check />{item}</li>)}</ul>
                <p className="lp3-plan-label">{t.plans.every}</p>
                <ul className="is-muted">{t.plans.everyItems.map(item => <li key={item}><Check />{item}</li>)}</ul>
                <p className="lp3-plan-deadline">{plan.deadline}</p>
                <Cta location={"plan_" + index} onOpen={openContactDialog} variant={featured ? "primary" : "dark"}>{t.cta}</Cta>
              </article>;
            })}</div>
            <p className="lp3-plans-note lp3-reveal">{t.plans.note}</p>
          </div>
        </section>

        {/* METODOLOGIA */}
        <section className="lp3-section lp3-dark" id="processo" aria-labelledby="lp3-method-title">
          <div className="lp3-wrap">
            <div className="lp3-split-head">
              <div className="lp3-reveal"><Pill>{t.method.pill}</Pill><h2 id="lp3-method-title">{t.method.title} <span className="lp3-muted">{t.method.muted}</span></h2></div>
              <p className="lp3-reveal" style={{ "--d": "120ms" } as CSSProperties}>{t.method.text}</p>
            </div>
            <ol className="lp3-pillars">{t.method.pillars.map(([title, text], index) => <li className="lp3-pillar lp3-reveal" style={{ "--d": index * 80 + "ms" } as CSSProperties} key={index}>
              <span className="lp3-pillar-n">{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={pillarIcons[index]} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </li>)}</ol>
          </div>
        </section>

        {/* SOBRE */}
        <section className="lp3-section lp3-white" id="sobre" aria-labelledby="lp3-about-title">
          <div className="lp3-wrap lp3-about">
            <div className="lp3-about-photo lp3-reveal">
              <Image src="/kassio-kennedy/kassio-kennedy-desenvolvimento.jpg" alt={t.about.photoAlt} fill sizes="(max-width: 860px) 92vw, 520px" />
              <div className="lp3-about-tech">
                <Marquee duration={30}>{technologies.slice(0, 5).map(([name, icon]) => <span className="lp3-chip" key={name}><Image src={icon} alt="" width={16} height={16} />{name}</span>)}</Marquee>
                <Marquee direction="right" duration={34}>{technologies.slice(5).map(([name, icon]) => <span className="lp3-chip" key={name}><Image src={icon} alt="" width={16} height={16} />{name}</span>)}</Marquee>
              </div>
            </div>
            <div className="lp3-about-copy lp3-reveal" style={{ "--d": "120ms" } as CSSProperties}>
              <Pill light>{t.about.pill}</Pill>
              <h2 id="lp3-about-title">Kassio Kennedy</h2>
              <p className="lp3-about-role">{t.about.role}</p>
              <p>{t.about.p1}</p>
              <p>{t.about.p2a}<strong>{t.about.p2b}</strong>{t.about.p2c}<strong>{t.about.p2d}</strong>{t.about.p2e}</p>
              <p>{t.about.p3}</p>
              <div className="lp3-about-actions">
                <Cta location="about" onOpen={openContactDialog} variant="dark">{t.about.cta}</Cta>
                <a className="lp3-text-link" href={whatsapp} target="_blank" rel="noreferrer" onClick={() => trackEvent("click_whatsapp", { page_path: window.location.pathname, button_location: "about" })}>{t.about.whatsapp} <Arrow /></a>
              </div>
            </div>
          </div>
        </section>

        {/* ESTRUTURA DE CONVERSÃO */}
        <section className="lp3-section lp3-dark" id="estrutura" aria-labelledby="lp3-anatomy-title">
          <div className="lp3-wrap">
            <div className="lp3-anatomy-head lp3-reveal"><Pill>{t.anatomy.pill}</Pill><h2 id="lp3-anatomy-title">{t.anatomy.title} <span className="lp3-muted">{t.anatomy.muted}</span></h2><p className="lp3-accent-line">{t.anatomy.accent}</p></div>
            <div className="lp3-anatomy lp3-reveal">
              <div className="lp3-anatomy-top"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm9 16-4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>{t.anatomy.search}</span><em>{t.anatomy.example}</em></div>
              <table>
                <caption className="lp3-sr">{t.anatomy.caption}</caption>
                <thead><tr>{t.anatomy.cols.map(col => <th scope="col" key={col}>{col}</th>)}</tr></thead>
                <tbody>{t.anatomy.rows.map(([section, goal, level], index) => <tr key={index}>
                  <th scope="row">{section}<span className="lp3-bar" aria-hidden="true"><i style={{ "--w": anatomyWeights[index], "--d": 300 + index * 120 + "ms" } as CSSProperties} /></span></th>
                  <td>{goal}</td>
                  <td><span className={"lp3-level " + levelClass(index)}>{level}</span></td>
                </tr>)}</tbody>
              </table>
              <div className="lp3-anatomy-foot"><div><small>{t.anatomy.planned}</small><strong>{t.anatomy.plannedValue}</strong></div><div><small>{t.anatomy.next}</small><strong className="is-accent">{t.anatomy.nextValue}</strong></div></div>
            </div>
            <div className="lp3-anatomy-cards">
              {t.anatomy.cards.map(([title, text], index) => <article className="lp3-reveal" style={{ "--d": index * 90 + "ms" } as CSSProperties} key={index}><small>{String(index + 1).padStart(2, "0")}</small><h3>{title}</h3><p>{text}</p></article>)}
            </div>
            <div className="lp3-anatomy-close lp3-reveal"><p>{t.anatomy.close1} <span>{t.anatomy.close2}</span></p><Cta location="anatomy" onOpen={openContactDialog}>{t.anatomy.cta}</Cta></div>
          </div>
        </section>

        {/* DEPOIMENTOS */}
        <section className="lp3-section lp3-white" id="depoimentos" aria-labelledby="lp3-reviews-title">
          <div className="lp3-wrap lp3-split-head">
            <div className="lp3-reveal"><Pill light>{t.reviews.pill}</Pill><h2 id="lp3-reviews-title">{t.reviews.title} <span className="lp3-muted">{t.reviews.muted}</span></h2></div>
            <a className="lp3-google-badge lp3-reveal" href={reviewsUrl} target="_blank" rel="noreferrer" style={{ "--d": "120ms" } as CSSProperties}>
              <span className="lp3-google-g"><Image src="/technologies/google.svg" alt="" width={26} height={26} /></span>
              <span><b aria-label={t.reviews.stars}>★★★★★</b><small>{t.reviews.badge}</small></span>
            </a>
          </div>
          <div className="lp3-reveal">
            <ReviewsSlider t={t.reviews} />
          </div>
        </section>

        {/* FAQ */}
        <section className="lp3-section lp3-ice" id="faq" aria-labelledby="lp3-faq-title">
          <div className="lp3-wrap lp3-faq">
            <div className="lp3-faq-head lp3-reveal">
              <Pill light>{t.faq.pill}</Pill>
              <h2 id="lp3-faq-title">{t.faq.title} <span className="lp3-muted">{t.faq.muted}</span></h2>
              <p>{t.faq.text}</p>
              <a className="lp3-btn lp3-shiny lp3-btn-dark" href={whatsapp} target="_blank" rel="noreferrer" onClick={() => trackEvent("click_whatsapp", { page_path: window.location.pathname, button_location: "faq" })}><span className="lp3-btn-label">{t.faq.cta}</span><i aria-hidden="true"><Arrow /></i></a>
            </div>
            <div className="lp3-faq-list">{faqList.map(([question, answer], index) => {
              const open = openFaq === index;
              // O wrapper .lp3-reveal recebe "is-visible" via IntersectionObserver (classList).
              // O estado aberto/fechado fica no filho para o React não sobrescrever essa classe ao re-renderizar.
              return <div className="lp3-reveal" style={{ "--d": index * 50 + "ms" } as CSSProperties} key={index}><div className={open ? "lp3-faq-item is-open" : "lp3-faq-item"}>
                <h3><button type="button" id={"lp3-faq-q" + index} aria-expanded={open} aria-controls={"lp3-faq-a" + index} onClick={() => {
                  setOpenFaq(open ? null : index);
                  if (!open) trackEvent("faq_open", { page_path: window.location.pathname, question: faqPt[index]?.[0] ?? "" });
                }}><span>{question}</span><i aria-hidden="true" /></button></h3>
                <div className="lp3-faq-answer" id={"lp3-faq-a" + index} role="region" aria-labelledby={"lp3-faq-q" + index}><div><p>{answer}</p></div></div>
              </div></div>;
            })}</div>
          </div>
        </section>

        {/* ORÇAMENTO */}
        <section className="lp3-section lp3-white lp3-form-section" id="orcamento" aria-labelledby="lp3-form-title">
          <div className="lp3-wrap">
            <div className="lp3-form-card">
              <div className="lp3-hero-grid" aria-hidden="true" />
              <div className="lp3-form-copy lp3-reveal">
                <Pill>{t.form.pill}</Pill>
                <h2 id="lp3-form-title">{t.form.title} <span className="lp3-muted">{t.form.muted}</span></h2>
                <p>{t.form.text}</p>
                <ul>{t.form.items.map(item => <li key={item}><Check />{item}</li>)}</ul>
              </div>
              <div className="lp3-form-shell lp3-reveal" style={{ "--d": "120ms" } as CSSProperties}><HeroLeadForm placement="lp-contact" locale={lang} leadContext={leadContext} copy={{ kicker: t.form.cardKicker, title: t.form.cardTitle, description: "", submitLabel: t.form.submit }} /></div>
            </div>
          </div>
        </section>

        <Footer t={t.footer} cta={t.cta} onOpen={openContactDialog} />
      </div>

      <button type="button" className="lp3-mobile-cta" onClick={() => {
        trackEvent("click_cta_service", { page_path: window.location.pathname, button_location: "mobile_fixed", link_text: t.mobileCta });
        openContactDialog();
      }}>{t.mobileCta} <Arrow /></button>
      <WhatsappWidget t={t.whats} lift={pastHero} pagePath={pagePath} lang={lang} />
    </main>
  </>;
}

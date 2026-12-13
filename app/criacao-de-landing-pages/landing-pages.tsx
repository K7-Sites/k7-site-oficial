"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { HeroLeadForm } from "@/components/hero-lead-form";
import { trackEvent } from "@/lib/analytics";
import { lpFaq } from "./content";

const whatsapp = "https://wa.me/5511992108602?text=" + encodeURIComponent("Olá! Vim pela página de Landing Pages da K7 Sites e gostaria de solicitar um orçamento.");
const reviewsUrl = "https://share.google/pDIhvdTpTxOyWEIOe";

const niches = ["advogados", "dentistas", "psicólogos", "barbearias", "clínicas de estética", "eletricistas", "contadores", "nutricionistas"];

const differentials = ["Alta performance", "Design exclusivo", "SEO técnico", "Mobile-first", "Foco em conversão", "Suporte próximo", "Entrega ágil", "Segurança"];

type Project = { id: string; label: string; url: string; src: string; description: string };

const projects: Project[] = [
  { id: "smilo", label: "Smilo CRM Odontológico", url: "https://www.smilo.com.br/", src: "/projetos-k7/smilo.png", description: "Site institucional de software para clínicas odontológicas, com apresentação de módulos, agenda, prontuário, cobranças, planos e prova social." },
  { id: "agencia", label: "Agência Diva", url: "https://www.agenciadiva.com/mentoria-agencia-diva", src: "/projetos-k7/agencia-diva.png", description: "Landing page de mentoria com narrativa comercial, apresentação da oferta, prova e CTA orientado à conversão." },
  { id: "odontologia", label: "Laila Araújo Clinic", url: "https://lailaaraujoclinic.vercel.app/", src: "/projetos-k7/laila-araujo-clinic.png", description: "Landing page odontológica com foco em posicionamento profissional, tratamentos e geração de novos contatos." },
  { id: "cruzeiro", label: "Cruzeiro Esporte Clube + CRM", url: "https://cruzeiroesporteclube.com.br/", src: "/projetos-k7/cruzeiro-crm.png", description: "Site institucional integrado a CRM, estruturado para conteúdo, relacionamento e operação digital do clube." },
  { id: "higienizacao", label: "Quality Higienização", url: "https://qualityhigienizacao.com.br/", src: "/projetos-k7/quality-higienizacao.png", description: "Página de serviços para higienização de estofados com comunicação objetiva, benefícios e solicitação de orçamento." },
  { id: "barbearia", label: "Barbearia", url: "https://kassio07.github.io/Barbearia/", src: "/projetos-k7/barbearia.png", description: "Landing page para barbearia com apresentação dos serviços, posicionamento premium e chamadas diretas para agendamento." },
  { id: "eletricista", label: "LS Climatização", url: "https://ls-climatizacao.vercel.app/", src: "/projetos-k7/ls-climatizacao.png", description: "Site de serviço local para climatização e elétrica, com oferta clara, confiança e contato rápido pelo WhatsApp." },
  { id: "advocacia", label: "Advocacia", url: "https://kassio07.github.io/Advogado/", src: "/projetos-k7/advocacia.png", description: "Projeto institucional para advocacia com foco em autoridade, áreas de atuação, confiança e facilidade de contato." },
];

const indicators = [
  { value: 200, suffix: "+", label: "sites entregues" },
  { value: 40, suffix: "+", label: "nichos atendidos" },
  { value: 48, suffix: "h", label: "de entrega ágil, conforme escopo" },
  { value: 100, suffix: "%", label: "responsivo e rápido" },
];

const plans = [
  {
    name: "Landing Page",
    badge: "Foco desta página",
    featured: true,
    price: "R$ 399",
    description: "Página única com um objetivo claro: transformar visitas em pedidos de orçamento. Ideal para anúncios, campanhas e lançamentos.",
    items: ["Estrutura de conversão por seções", "WhatsApp e formulário integrados", "Pronta para Google Ads e Meta Ads"],
    deadline: "Pode ficar pronta em até 48h, conforme o escopo",
  },
  {
    name: "Site Institucional",
    badge: "",
    featured: false,
    price: "R$ 699",
    description: "Seu negócio completo na internet, com páginas de serviços, sobre e contato para passar autoridade.",
    items: ["Páginas de serviços, sobre e contato", "Estrutura de SEO para o Google", "Pronto para crescer com novas páginas"],
    deadline: "Prazo definido conforme o escopo",
  },
  {
    name: "Projeto sob medida",
    badge: "",
    featured: false,
    price: "",
    description: "Sistemas, integrações e páginas com regras específicas da sua operação, planejados a partir do seu processo.",
    items: ["Escopo desenhado para o seu negócio", "Integrações e automações", "Painel de gestão quando necessário"],
    deadline: "Orçamento após avaliação",
  },
];

const everyProject = ["Design exclusivo com a sua marca", "Textos organizados para conversão", "Carregamento rápido e ótima leitura no celular", "Boas práticas de SEO técnico"];

const pillars = [
  ["Diagnóstico e briefing", "Entendemos oferta, público, objetivo e concorrência antes de desenhar qualquer tela. É isso que define a ordem das seções.", "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm9 16-4-4"],
  ["Estratégia e copy", "Organizamos a mensagem para responder às dúvidas certas na hora certa e levar o visitante até o botão de contato.", "M4 6h16M4 12h10M4 18h7"],
  ["Design exclusivo", "Hierarquia, contraste e identidade visual da sua marca guiando o olhar para o que importa, sem cara de template.", "M12 3l2.6 5.6L20 9.5l-4 4 1 5.5-5-2.8-5 2.8 1-5.5-4-4 5.4-.9L12 3Z"],
  ["Desenvolvimento rápido", "Código leve e imagens otimizadas para a página abrir rápido e não desperdiçar o clique que você pagou.", "M13 2 4 14h7l-1 8 9-12h-7l1-8Z"],
  ["Responsividade e publicação", "Testamos em celular, tablet e computador, publicamos e aplicamos os ajustes previstos no escopo.", "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 17h2"],
];

const technologies = [
  ["Next.js", "/technologies/nextjs.svg"], ["TypeScript", "/technologies/typescript.svg"], ["JavaScript", "/technologies/javascript.svg"], ["Node.js", "/technologies/nodejs.svg"], ["PHP", "/technologies/php.svg"],
  ["CSS", "/technologies/css.svg"], ["Figma", "/technologies/figma.svg"], ["Vercel", "/technologies/vercel.svg"], ["Google", "/technologies/google.svg"], ["VS Code", "/technologies/visual-studio-code.svg"],
];

const anatomy = [
  ["Hero com proposta de valor", "Explicar em segundos o que você oferece", 0.92, "alta"],
  ["Prova social", "Mostrar que outras pessoas já confiaram", 0.86, "alta"],
  ["Benefícios e diferenciais", "Responder “por que escolher você?”", 0.64, "média"],
  ["Oferta e investimento", "Deixar claro o que está incluso", 0.8, "alta"],
  ["Perguntas frequentes", "Quebrar objeções antes do contato", 0.58, "média"],
] as const;

const testimonials = [
  { name: "Kaio Santos", text: "Excelente experiência com a K7 Sites! Desde o primeiro contato, demonstraram profissionalismo, atenção aos detalhes e muita dedicação para entregar um resultado de qualidade. O atendimento foi muito bom e o trabalho superou minhas expectativas. Dá para perceber o cuidado e o compromisso em cada etapa. Recomendo muito para quem procura um serviço profissional, confiável e de qualidade!" },
  { name: "Beatriz Araújo", text: "Atendimento excelente. Criou minha página voltada para odontologia e hoje prospecto ainda mais clientes através dela. Obrigada." },
  { name: "Alexandre Do Nascimento Ribeiro Pizatto", text: "Se pudesse dava nota 1000 pra vocês! Superaram minhas expectativas em todos sentidos, custei pra achar mas finalmente achei uma empresa séria!! Sucesso sempre." },
  { name: "Gabriel Rodrigues Da Luz", text: "Excelente trabalho, atendeu a demanda e me deu sugestões que foram eficazes no meu negócio." },
  { name: "Kaique Júnior Macedo", text: "Excelente experiência, criaram o site da minha lavanderia. Ótimos profissionais, só tenho a agradecer, Deus abençoe vocês." },
  { name: "Daniele Pedrosa", text: "Amei o site que criou pra mim! Exatamente da forma que solicitei. Excelente profissional!" },
  { name: "Breno Miguel", text: "Superou as expectativas, muito bom o trabalho e muita dedicação, sucesso." },
];

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function Arrow() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function Check() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.2 4L19 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function Pill({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={light ? "lp3-pill is-light" : "lp3-pill"}><span aria-hidden="true">↗</span>{children}</p>;
}

function Cta({ children, location, onOpen, variant = "primary" }: { children: string; location: string; onOpen: () => void; variant?: "primary" | "dark" }) {
  return <button type="button" className={"lp3-btn lp3-btn-" + variant} onClick={() => {
    trackEvent("click_cta_service", { page_path: window.location.pathname, button_location: location, link_text: children });
    onOpen();
  }}>{children}<i aria-hidden="true"><Arrow /></i></button>;
}

/** Eyebrow da hero: digita e apaga os nichos, com cursor piscando. */
function NicheTypewriter() {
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
  }, []);
  return <><span className="lp3-sr">Landing pages para diversos nichos</span><span aria-hidden="true">Landing page para <b>{text}</b><i className="lp3-caret" /></span></>;
}

/** Contador que termina exatamente no valor final; rótulo acessível fixo. */
function Counter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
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

/** Faixa infinita: a primeira cópia é acessível, a segunda é decorativa e inerte. */
function Marquee({ children, direction = "left", duration = 48, className = "" }: { children: ReactNode; direction?: "left" | "right"; duration?: number; className?: string }) {
  return <div className={"lp3-marquee " + className} style={{ "--lp3-duration": duration + "s" } as CSSProperties}>
    <div className={"lp3-marquee-track is-" + direction}>
      <div className="lp3-marquee-group">{children}</div>
      <div className="lp3-marquee-group" aria-hidden="true" inert>{children}</div>
    </div>
  </div>;
}

function ProjectCard({ project, onZoom }: { project: Project; onZoom: (project: Project) => void }) {
  return <article className="lp3-project">
    <div className="lp3-browser"><span aria-hidden="true"><i /><i /><i /></span><small>{project.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</small></div>
    <div className="lp3-project-shot">
      <Image src={project.src} alt={"Prévia do projeto " + project.label} fill sizes="(max-width: 620px) 82vw, 460px" />
      <button type="button" className="lp3-zoom" onClick={() => onZoom(project)} aria-label={"Ampliar projeto " + project.label}>Ampliar <Arrow /></button>
    </div>
    <footer><strong>{project.label}</strong></footer>
  </article>;
}

export default function LandingPages() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState<Project | null>(null);
  const contactDialogRef = useRef<HTMLDialogElement>(null);
  const projectDialogRef = useRef<HTMLDialogElement>(null);
  const sentScroll = useRef({ half: false, almost: false });

  const openContactDialog = () => {
    setMenuOpen(false);
    contactDialogRef.current?.showModal();
  };
  const openProject = (project: Project) => {
    setZoomed(project);
    projectDialogRef.current?.showModal();
    trackEvent("project_zoom", { page_path: window.location.pathname, project: project.label });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: .14, rootMargin: "0px 0px -6% 0px" });
    document.querySelectorAll(".lp3-reveal").forEach(el => observer.observe(el));

    // Clique no backdrop fecha os diálogos (Esc e botão × já são nativos/visíveis).
    const dialogs = [contactDialogRef.current, projectDialogRef.current].filter((d): d is HTMLDialogElement => Boolean(d));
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
      document.body.classList.toggle("lp3-past-hero", y > innerHeight * .75);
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

  const closeMenu = () => setMenuOpen(false);

  return <main className="lp3-page" id="inicio">
    <dialog ref={contactDialogRef} className="lp3-dialog" aria-label="Solicitar orçamento">
      <div className="lp3-dialog-inner">
        <button type="button" className="lp3-dialog-close" aria-label="Fechar formulário" onClick={() => contactDialogRef.current?.close()}>×</button>
        <HeroLeadForm placement="lp-modal" />
      </div>
    </dialog>

    <dialog ref={projectDialogRef} className="lp3-dialog lp3-lightbox" aria-label={zoomed ? "Projeto " + zoomed.label : "Projeto"} onClose={() => setZoomed(null)}>
      {zoomed && <div className="lp3-lightbox-inner">
        <button type="button" className="lp3-dialog-close" aria-label="Fechar projeto" onClick={() => projectDialogRef.current?.close()}>×</button>
        <div className="lp3-lightbox-shot"><Image src={zoomed.src} alt={"Prévia ampliada do projeto " + zoomed.label} fill sizes="(max-width: 1100px) 94vw, 1040px" /></div>
        <div className="lp3-lightbox-meta"><div><strong>{zoomed.label}</strong><p>{zoomed.description}</p></div><a href={zoomed.url} target="_blank" rel="noreferrer">Visitar site <Arrow /></a></div>
      </div>}
    </dialog>

    <div className="lp3-progress" aria-hidden="true" />

    <header className="lp3-header">
      <Link className="lp3-brand" href="/" aria-label="K7 Sites — página inicial"><Image src="/k7-preloader-logo.png" alt="K7 Sites" width={84} height={87} priority /></Link>
      <nav id="lp3-nav" className={menuOpen ? "lp3-nav is-open" : "lp3-nav"} aria-label="Navegação da página">
        <a href="#portfolio" onClick={closeMenu}>Projetos</a>
        <a href="#investimento" onClick={closeMenu}>Investimento</a>
        <a href="#processo" onClick={closeMenu}>Metodologia</a>
        <a href="#sobre" onClick={closeMenu}>Sobre</a>
        <a href="#depoimentos" onClick={closeMenu}>Depoimentos</a>
        <a href="#faq" onClick={closeMenu}>Dúvidas</a>
      </nav>
      <Cta location="header" onOpen={openContactDialog}>Solicitar orçamento</Cta>
      <button className={menuOpen ? "lp3-menu is-open" : "lp3-menu"} type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} aria-controls="lp3-nav" onClick={() => setMenuOpen(v => !v)}><span /><span /></button>
    </header>

    {/* HERO — fica fixa enquanto o portfólio sobe por cima (efeito cortina) */}
    <section className="lp3-hero" aria-labelledby="lp3-hero-title">
      <div className="lp3-hero-grid" aria-hidden="true" />
      <div className="lp3-hero-glow" aria-hidden="true" />
      <div className="lp3-towers is-left" aria-hidden="true"><div className="lp3-tower t1" /><div className="lp3-tower t2" /></div>
      <div className="lp3-towers is-right" aria-hidden="true"><div className="lp3-tower t2" /><div className="lp3-tower t1" /></div>
      <div className="lp3-hero-content">
        <p className="lp3-hero-eyebrow lp3-anim-down"><span className="lp3-dot" aria-hidden="true" /><NicheTypewriter /></p>
        <h1 id="lp3-hero-title" className="lp3-anim-up" style={{ animationDelay: "120ms" }}><span className="lp3-line">Criação de landing pages</span> <span className="lp3-line">que transformam visitas</span> <span className="lp3-muted">em clientes</span></h1>
        <p className="lp3-hero-text lp3-anim-up" style={{ animationDelay: "240ms" }}>Páginas rápidas, pensadas para o celular e preparadas para anúncios e para o Google, com contato direto pelo WhatsApp ou formulário. A partir de R$ 399, com entrega em até 48 horas conforme o escopo.</p>
        <div className="lp3-hero-actions lp3-anim-up" style={{ animationDelay: "360ms" }}>
          <Cta location="hero" onOpen={openContactDialog}>Solicitar orçamento</Cta>
          <a className="lp3-btn lp3-btn-ghost" href="#portfolio">Ver projetos<i aria-hidden="true"><Arrow /></i></a>
        </div>
      </div>
    </section>

    <div className="lp3-stack">
      {/* PORTFÓLIO */}
      <section className="lp3-section lp3-white lp3-curtain" id="portfolio" aria-labelledby="lp3-portfolio-title">
        <div className="lp3-wrap lp3-split-head">
          <div className="lp3-reveal"><Pill light>Portfólio</Pill><h2 id="lp3-portfolio-title">Projetos que já <span className="lp3-muted">colocamos no ar</span></h2></div>
          <p className="lp3-reveal" style={{ "--d": "120ms" } as CSSProperties}>Landing pages e sites reais de diferentes segmentos. Cada um com identidade própria, mas todos com o mesmo objetivo: facilitar o próximo passo do cliente.</p>
        </div>
        <div className="lp3-portfolio lp3-reveal">
          <Marquee direction="left" duration={56}>{projects.slice(0, 4).map(project => <ProjectCard project={project} onZoom={openProject} key={project.id} />)}</Marquee>
          <Marquee direction="right" duration={60}>{projects.slice(4).map(project => <ProjectCard project={project} onZoom={openProject} key={project.id} />)}</Marquee>
        </div>
      </section>

      {/* INDICADORES */}
      <section className="lp3-section lp3-dark" aria-labelledby="lp3-numbers-title">
        <div className="lp3-wrap">
          <div className="lp3-center-head lp3-reveal"><Pill>Resultados</Pill><h2 id="lp3-numbers-title">Experiência que <span className="lp3-muted">sustenta cada entrega</span></h2></div>
          <div className="lp3-indicators">{indicators.map(item => <Counter {...item} key={item.label} />)}</div>
        </div>
      </section>

      {/* FAIXA DE DIFERENCIAIS */}
      <section className="lp3-strip" aria-label="Diferenciais">
        <Marquee duration={36}>{differentials.map(item => <span className="lp3-strip-item" key={item}><i aria-hidden="true">✦</i>{item}</span>)}</Marquee>
      </section>

      {/* INVESTIMENTO */}
      <section className="lp3-section lp3-ice" id="investimento" aria-labelledby="lp3-plans-title">
        <div className="lp3-wrap">
          <div className="lp3-center-head lp3-reveal"><Pill light>Serviços</Pill><h2 id="lp3-plans-title">O formato certo <span className="lp3-muted">para cada momento do seu negócio</span></h2><p>Da landing page ao projeto sob medida. Cada proposta é montada conforme o escopo real, sem pacote engessado, e você recebe tudo explicado antes de começar.</p></div>
          <div className="lp3-plans">{plans.map((plan, index) => <article className={plan.featured ? "lp3-plan is-featured lp3-reveal" : "lp3-plan lp3-reveal"} style={{ "--d": index * 90 + "ms" } as CSSProperties} key={plan.name}>
            {plan.badge && <span className="lp3-plan-badge">{plan.badge}</span>}
            <h3>{plan.name}</h3>
            <p className="lp3-plan-desc">{plan.description}</p>
            <p className="lp3-plan-price">{plan.price ? <><small>a partir de</small>{plan.price}</> : <><small>investimento</small>Sob consulta</>}</p>
            <ul>{plan.items.map(item => <li key={item}><Check />{item}</li>)}</ul>
            <p className="lp3-plan-label">Em todo projeto</p>
            <ul className="is-muted">{everyProject.map(item => <li key={item}><Check />{item}</li>)}</ul>
            <p className="lp3-plan-deadline">{plan.deadline}</p>
            <Cta location={"plan_" + plan.name} onOpen={openContactDialog} variant={plan.featured ? "primary" : "dark"}>Solicitar orçamento</Cta>
          </article>)}</div>
          <p className="lp3-plans-note lp3-reveal">Pagamento padrão: 50% para iniciar e 50% na conclusão.</p>
        </div>
      </section>

      {/* METODOLOGIA */}
      <section className="lp3-section lp3-dark" id="processo" aria-labelledby="lp3-method-title">
        <div className="lp3-wrap">
          <div className="lp3-split-head">
            <div className="lp3-reveal"><Pill>Metodologia</Pill><h2 id="lp3-method-title">Uma página que vende <span className="lp3-muted">nasce de 5 pilares</span></h2></div>
            <p className="lp3-reveal" style={{ "--d": "120ms" } as CSSProperties}>Sem esses pilares bem resolvidos, o anúncio leva o visitante até a página e ele vai embora sem chamar.</p>
          </div>
          <ol className="lp3-pillars">{pillars.map(([title, text, icon], index) => <li className="lp3-pillar lp3-reveal" style={{ "--d": index * 80 + "ms" } as CSSProperties} key={title}>
            <span className="lp3-pillar-n">{String(index + 1).padStart(2, "0")}</span>
            <h3>{title}</h3>
            <p>{text}</p>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </li>)}</ol>
        </div>
      </section>

      {/* SOBRE */}
      <section className="lp3-section lp3-white" id="sobre" aria-labelledby="lp3-about-title">
        <div className="lp3-wrap lp3-about">
          <div className="lp3-about-photo lp3-reveal">
            <Image src="/kassio-kennedy/kassio-kennedy-desenvolvimento.jpg" alt="Kassio Kennedy, fundador da K7 Sites, em seu espaço de trabalho" fill sizes="(max-width: 860px) 92vw, 520px" />
            <div className="lp3-about-tech">
              <Marquee duration={30}>{technologies.slice(0, 5).map(([name, icon]) => <span className="lp3-chip" key={name}><Image src={icon} alt="" width={16} height={16} />{name}</span>)}</Marquee>
              <Marquee direction="right" duration={34}>{technologies.slice(5).map(([name, icon]) => <span className="lp3-chip" key={name}><Image src={icon} alt="" width={16} height={16} />{name}</span>)}</Marquee>
            </div>
          </div>
          <div className="lp3-about-copy lp3-reveal" style={{ "--d": "120ms" } as CSSProperties}>
            <Pill light>Quem está por trás</Pill>
            <h2 id="lp3-about-title">Kassio Kennedy</h2>
            <p className="lp3-about-role">Fundador da K7 Sites · Engenheiro de Software</p>
            <p>Crio landing pages e sites que unem estratégia, design e código para fazer pequenos negócios e profissionais serem levados a sério na internet.</p>
            <p>Formado em <strong>Engenharia de Software</strong> e desenvolvedor web, já entreguei <strong>mais de 200 sites</strong> para mais de 40 nichos diferentes.</p>
            <p>Você fala direto com quem desenvolve o seu projeto, do briefing à publicação, sem intermediários.</p>
            <div className="lp3-about-actions">
              <Cta location="about" onOpen={openContactDialog} variant="dark">Vamos conversar</Cta>
              <a className="lp3-text-link" href={whatsapp} target="_blank" rel="noreferrer" onClick={() => trackEvent("click_whatsapp", { page_path: window.location.pathname, button_location: "about" })}>Chamar no WhatsApp <Arrow /></a>
            </div>
          </div>
        </div>
      </section>

      {/* ANATOMIA DA PÁGINA */}
      <section className="lp3-section lp3-dark" id="estrutura" aria-labelledby="lp3-anatomy-title">
        <div className="lp3-wrap">
          <div className="lp3-anatomy-head lp3-reveal"><Pill>Estrutura de conversão</Pill><h2 id="lp3-anatomy-title">E se cada seção da sua página <span className="lp3-muted">tivesse uma função clara?</span></h2><p className="lp3-accent-line">Tem. E é assim que planejamos antes de desenhar.</p></div>
          <div className="lp3-anatomy lp3-reveal">
            <div className="lp3-anatomy-top"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm9 16-4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>landing page para clínica odontológica</span><em>exemplo</em></div>
            <table>
              <caption className="lp3-sr">Exemplo de estrutura de landing page, com o objetivo de cada seção e seu peso na decisão do visitante</caption>
              <thead><tr><th scope="col">Seção</th><th scope="col">Objetivo</th><th scope="col">Peso na decisão</th></tr></thead>
              <tbody>{anatomy.map(([section, goal, weight, level], index) => <tr key={section}>
                <th scope="row">{section}<span className="lp3-bar" aria-hidden="true"><i style={{ "--w": weight, "--d": 300 + index * 120 + "ms" } as CSSProperties} /></span></th>
                <td>{goal}</td>
                <td><span className={"lp3-level is-" + (level === "alta" ? "high" : "mid")}>{level}</span></td>
              </tr>)}</tbody>
            </table>
            <div className="lp3-anatomy-foot"><div><small>Seções planejadas</small><strong>5 etapas</strong></div><div><small>Próximo passo</small><strong className="is-accent">WhatsApp ou formulário ↗</strong></div></div>
          </div>
          <div className="lp3-anatomy-cards">
            {[["Ordem de leitura", "Quem chega pelo anúncio precisa entender a oferta antes de rolar a página."], ["Objeções respondidas", "Preço, prazo e confiança aparecem antes de virarem motivo para desistir."], ["Contato sempre visível", "O botão certo no lugar certo, no celular e no computador."]].map(([title, text], index) => <article className="lp3-reveal" style={{ "--d": index * 90 + "ms" } as CSSProperties} key={title}><small>{String(index + 1).padStart(2, "0")}</small><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          <div className="lp3-anatomy-close lp3-reveal"><p>Primeiro a estrutura, depois o visual. <span>É essa a diferença entre ter uma página e ter uma página que vende.</span></p><Cta location="anatomy" onOpen={openContactDialog}>Planejar minha página</Cta></div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section className="lp3-section lp3-white" id="depoimentos" aria-labelledby="lp3-reviews-title">
        <div className="lp3-wrap lp3-split-head">
          <div className="lp3-reveal"><Pill light>Depoimentos</Pill><h2 id="lp3-reviews-title">Veja o que dizem <span className="lp3-muted">nossos clientes</span></h2></div>
          <a className="lp3-google-badge lp3-reveal" href={reviewsUrl} target="_blank" rel="noreferrer" style={{ "--d": "120ms" } as CSSProperties}>
            <span className="lp3-google-g"><Image src="/technologies/google.svg" alt="" width={26} height={26} /></span>
            <span><b aria-label="5 de 5 estrelas">★★★★★</b><small>Avaliações reais no Google ↗</small></span>
          </a>
        </div>
        <div className="lp3-reveal">
          <Marquee duration={70} className="lp3-reviews">{testimonials.map(item => <article className="lp3-review" key={item.name}>
            <span className="lp3-stars" aria-label="5 de 5 estrelas">★★★★★</span>
            <p>“{item.text}”</p>
            <footer><span className="lp3-avatar" aria-hidden="true">{item.name.charAt(0)}</span><div><a href={reviewsUrl} target="_blank" rel="noreferrer">{item.name}</a><small>Avaliação no Google</small></div></footer>
          </article>)}</Marquee>
        </div>
      </section>

      {/* FAQ */}
      <section className="lp3-section lp3-ice" id="faq" aria-labelledby="lp3-faq-title">
        <div className="lp3-wrap lp3-faq">
          <div className="lp3-faq-head lp3-reveal">
            <Pill light>Perguntas frequentes</Pill>
            <h2 id="lp3-faq-title">Tire suas dúvidas <span className="lp3-muted">antes de começar</span></h2>
            <p>As perguntas que mais aparecem antes de iniciar uma landing page. Não encontrou a sua?</p>
            <a className="lp3-btn lp3-btn-dark" href={whatsapp} target="_blank" rel="noreferrer" onClick={() => trackEvent("click_whatsapp", { page_path: window.location.pathname, button_location: "faq" })}>Falar com a K7<i aria-hidden="true"><Arrow /></i></a>
          </div>
          <div className="lp3-faq-list">{lpFaq.map(([question, answer], index) => {
            const open = openFaq === index;
            return <div className={open ? "lp3-faq-item is-open lp3-reveal" : "lp3-faq-item lp3-reveal"} style={{ "--d": index * 50 + "ms" } as CSSProperties} key={question}>
              <h3><button type="button" id={"lp3-faq-q" + index} aria-expanded={open} aria-controls={"lp3-faq-a" + index} onClick={() => {
                setOpenFaq(open ? null : index);
                if (!open) trackEvent("faq_open", { page_path: window.location.pathname, question });
              }}><span>{question}</span><i aria-hidden="true" /></button></h3>
              <div className="lp3-faq-answer" id={"lp3-faq-a" + index} role="region" aria-labelledby={"lp3-faq-q" + index}><div><p>{answer}</p></div></div>
            </div>;
          })}</div>
        </div>
      </section>

      {/* ORÇAMENTO */}
      <section className="lp3-section lp3-white lp3-form-section" id="orcamento" aria-labelledby="lp3-form-title">
        <div className="lp3-wrap">
          <div className="lp3-form-card">
            <div className="lp3-hero-grid" aria-hidden="true" />
            <div className="lp3-form-copy lp3-reveal">
              <Pill>Orçamento personalizado</Pill>
              <h2 id="lp3-form-title">Vamos tirar sua landing page <span className="lp3-muted">do papel?</span></h2>
              <p>Conte em poucos passos o que você precisa. Retornamos com uma orientação clara sobre o melhor formato, o prazo e o investimento para o seu projeto.</p>
              <ul><li><Check />Projetos a partir de R$ 399</li><li><Check />Atendimento 100% online para todo o Brasil</li><li><Check />Contato direto com quem desenvolve</li></ul>
            </div>
            <div className="lp3-form-shell lp3-reveal" style={{ "--d": "120ms" } as CSSProperties}><HeroLeadForm placement="lp-contact" copy={{ kicker: "SOLICITAR ORÇAMENTO", title: "Conte sobre o seu projeto", description: "", submitLabel: "Quero meu orçamento" }} /></div>
          </div>
        </div>
      </section>
    </div>

    <button type="button" className="lp3-mobile-cta" onClick={() => {
      trackEvent("click_cta_service", { page_path: window.location.pathname, button_location: "mobile_fixed", link_text: "Solicitar orçamento" });
      openContactDialog();
    }}>Solicitar orçamento <Arrow /></button>
  </main>;
}

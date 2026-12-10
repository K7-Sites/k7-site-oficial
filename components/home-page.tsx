"use client";

import Image, { getImageProps } from "next/image";
import { HeroLeadForm } from "@/components/hero-lead-form";
import {TestimonialsSlider} from "@/components/shared-social-proof";
import {faqs} from "@/lib/faqs";
import { useEffect, useRef, useState } from "react";
import { TumbleDeckShowcase, type TumbleCard } from "@/components/ui/tumble-deck-showcase";
import { HomeProjectsSection } from "@/components/ui/home-projects-gallery";
import { SitePreloader } from "@/components/site-preloader";
import { trackEvent } from "@/lib/analytics";
import { getNichePage, pages as nichePages } from "@/lib/niche-pages";

const whatsappLink = "https://wa.me/5511992108602?text=Ol%C3%A1%21%20Vim%20pelo%20site%20da%20K7%20Sites%20e%20gostaria%20de%20pedir%20um%20or%C3%A7amento.";
const googleReviewsLink = "https://share.google/pDIhvdTpTxOyWEIOe";
const heroTitleWords = [
  { text: "Seu" }, { text: "site" }, { text: "precisa" }, { text: "trazer" },
  { text: "clientes." }, { text: "Não" }, { text: "só" }, { text: "existir.", accent: true },
];

const technologies = [
  { name: "Google", icon: "/technologies/google.svg" },
  { name: "Vercel", icon: "/technologies/vercel.svg" },
  { name: "Figma", icon: "/technologies/figma.svg" },
  { name: "JavaScript", icon: "/technologies/javascript.svg" },
  { name: "TypeScript", icon: "/technologies/typescript.svg" },
  { name: "CSS", icon: "/technologies/css.svg" },
  { name: "Node.js", icon: "/technologies/nodejs.svg" },
  { name: "Visual Studio Code", icon: "/technologies/visual-studio-code.svg" },
  { name: "Next.js", icon: "/technologies/nextjs.svg" },
  { name: "PHP", icon: "/technologies/php.svg" },
];

type ServiceIcon = "landing" | "site" | "onepage" | "seo" | "system" | "hosting" | "maintenance";

const services: { number: string; icon: ServiceIcon; title: string; text: string; benefits: string[]; tag: string; href?: string }[] = [
  { number: "01", icon: "landing", title: "Landing pages", tag: "Anúncios e campanhas", href: "/criacao-de-landing-pages", text: "Uma página com um único objetivo: transformar o visitante em pedido de orçamento. Ideal para quem investe em anúncios e quer aproveitar cada clique.", benefits: ["Estrutura focada em conversão", "Formulário e WhatsApp integrados", "Pronta para Google Ads e Meta Ads", "Rápida no celular"] },
  { number: "02", icon: "site", title: "Sites institucionais", tag: "Presença e autoridade", text: "Seu negócio completo na internet: quem você é, o que faz e por que escolher você. Um site que faz sua empresa ser levada a sério antes do primeiro contato.", benefits: ["Páginas de serviços, sobre e contato", "Estrutura de SEO para o Google", "Design exclusivo com a sua marca", "Pronto para crescer com novas páginas"] },
  { number: "03", icon: "onepage", title: "Sites one page", tag: "Rápido e objetivo", text: "Tudo sobre o seu negócio em uma única página, organizada em seções. O jeito mais rápido de sair do zero e ter um site profissional no ar.", benefits: ["Apresentação, serviços e contato em um só lugar", "Navegação simples e direta", "Ideal para profissionais e negócios locais", "Chamada para contato em cada seção"] },
  { number: "04", icon: "seo", title: "SEO e posicionamento no Google", tag: "Clientes sem pagar por clique", text: "Apareça para quem já está procurando o que você vende. Otimizamos seu site para o Google encontrar, entender e mostrar o seu negócio nas buscas.", benefits: ["Pesquisa de palavras-chave do seu nicho", "Otimização de títulos, conteúdo e velocidade", "SEO local para aparecer na sua região", "Acompanhamento pelo Google Search Console"] },
  { number: "05", icon: "system", title: "Sistemas sob medida", tag: "Gestão e automação", text: "Pare de controlar o negócio em planilhas e mensagens soltas. Criamos sistemas web do jeito que a sua operação funciona: CRM, agendamentos, painéis e automações.", benefits: ["Leads e clientes organizados em um só lugar", "Menos trabalho manual e menos erros", "Acesso de qualquer lugar, com login e permissões", "Integração com o seu site"] },
  { number: "06", icon: "hosting", title: "Hospedagem de sites", tag: "Site sempre no ar", text: "Esqueça painel técnico, renovação esquecida e site fora do ar. Cuidamos da hospedagem para você focar no que importa: atender seus clientes.", benefits: ["Configuração de domínio e certificado SSL", "Backups e monitoramento do site", "Ambiente rápido e seguro", "Suporte direto com quem configurou"] },
  { number: "07", icon: "maintenance", title: "Manutenção e atualização", tag: "Contrato mensal", text: "Site ou sistema parado perde cliente. Com um contrato de manutenção, seu projeto recebe atualizações, ajustes e correções sem você precisar pedir orçamento toda vez.", benefits: ["Atualização de textos, imagens e conteúdos", "Correção de erros e ajustes técnicos", "Melhorias contínuas em sites e sistemas", "Um responsável técnico para o seu projeto"] },
];

const serviceImages: Record<ServiceIcon, { src: string; alt: string }> = {
  landing: { src: "/servicos/landing-pages.webp", alt: "Pessoa navegando em uma landing page no notebook" },
  site: { src: "/servicos/sites-institucionais.webp", alt: "Site institucional aberto em um notebook sobre a mesa de trabalho" },
  onepage: { src: "/servicos/sites-one-page.webp", alt: "Mão segurando um celular com um site aberto" },
  seo: { src: "/servicos/seo.webp", alt: "Painel com impressões, cliques e CTR de buscas no Google" },
  system: { src: "/servicos/sistemas-sob-medida.webp", alt: "Notebook exibindo um painel de sistema com gráficos" },
  hosting: { src: "/servicos/hospedagem.webp", alt: "Cabos de rede conectados aos servidores de um data center" },
  maintenance: { src: "/servicos/manutencao.webp", alt: "Notebook com código sendo atualizado por um desenvolvedor" },
};

const deliveries = [
  { icon: "⚡︎", title: "Carrega rápido", text: "Página lenta perde o visitante antes de mostrar qualquer coisa. Seu site abre rápido no celular e no computador." },
  { icon: "▣", title: "Design sob medida e responsivo", text: "Visual alinhado à sua marca, que passa a mesma qualidade do que você entrega, em qualquer tela." },
  { icon: "↗", title: "Caminho claro até o contato", text: "Cada seção leva o visitante ao próximo passo: pedir orçamento. Sem distração e sem se perder." },
  { icon: "⌕", title: "Pronto para o Google", text: "Estrutura técnica de SEO para o Google entender sua página e apresentar seu negócio para quem procura." },
  { icon: "◉", title: "Contato sem atrito", text: "Formulário rápido e WhatsApp a um clique: o cliente escolhe como prefere falar com você." },
  { icon: "⬡", title: "Acompanhamento de verdade", text: "Você não fica sozinho: orientamos cada etapa até o projeto entrar no ar, e seguimos disponíveis depois dele." },
];

const segmentPages = nichePages.filter(([, , kind]) => kind === "site").map(([slug]) => {
  const name = getNichePage(slug)?.niche.name ?? slug;
  return { href: `/${slug}`, label: name.charAt(0).toUpperCase() + name.slice(1) };
});

const nicheDeckSizes = "(max-width: 420px) 80vw, (max-width: 1040px) 62vw, 930px";
const nicheDeck = [
  { src: "/niche-premium/dentista/criacao-de-landing-pages-dentistas.webp", niche: "Dentistas" },
  { src: "/niche-premium/eletricista/criacao-de-landing-pages-sites-para-eletricistas.webp", niche: "Eletricistas" },
  { src: "/niche-premium/harmonizacao/harmonizacao-facial-sites-landing-pages.webp", niche: "Harmonização facial" },
  { src: "/niche-premium/higienizacao/higienizacao-de-estofado-site-landing-pages-profissionais.webp", niche: "Higienização de estofados" },
  { src: "/niche-premium/psicologia/landing-pages-psicologos.webp", niche: "Psicólogos" },
  { src: "/niche-premium/dentista/landing-pages-dentistas-hero.webp", niche: "Dentistas" },
  { src: "/niche-premium/eletricista/site-lp-eletricista.webp", niche: "Eletricistas" },
  { src: "/niche-premium/harmonizacao/sites-landing-pages-harmonizacao.webp", niche: "Harmonização facial" },
  { src: "/niche-premium/higienizacao/higienizacao-de-estofados-sites-landing-pages-profissionais.webp", niche: "Higienização de estofados" },
  { src: "/niche-premium/psicologia/site-psicologos.webp", niche: "Psicólogos" },
];

// Passa pelo otimizador do next/image (srcset/WebP redimensionado); o deck troca o src dos slots em tempo de execução.
const nicheDeckCards: TumbleCard[] = nicheDeck.map(({ src, niche }) => {
  const { props } = getImageProps({ src, alt: "", width: 1536, height: 1024, sizes: nicheDeckSizes, quality: 75 });
  return { src: props.src, srcSet: props.srcSet, sizes: nicheDeckSizes, alt: `Mockup demonstrativo de site para ${niche.toLowerCase()} no computador e no celular` };
});

const nicheLabels = [...new Set(nicheDeck.map((item) => item.niche))];



const Check = () => <span className="check" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none"><path d="m5 10.2 3.1 3.1L15.5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></span>;

const Arrow = ({ diagonal = false }: { diagonal?: boolean }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d={diagonal ? "M7 17 17 7M8 7h9v9" : "M5 12h14M14 7l5 5-5 5"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);


function CounterStat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [displayValue, setDisplayValue] = useState(0);
  const statRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stat = statRef.current;
    if (!stat) return;

    let animationFrame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setDisplayValue(value);
        return;
      }

      const startedAt = performance.now();
      const duration = 1400;
      const animate = (time: number) => {
        const progress = Math.min((time - startedAt) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(Math.round(value * easedProgress));
        if (progress < 1) animationFrame = requestAnimationFrame(animate);
      };
      animationFrame = requestAnimationFrame(animate);
    }, { threshold: 0.35 });

    observer.observe(stat);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [value]);

  return (
    <article className="stat-item" ref={statRef} aria-label={`${value}${suffix} ${label}`}>
      <strong aria-hidden="true"><span>{displayValue}</span><i>{suffix}</i></strong>
      <p>{label}</p>
    </article>
  );
}

export function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const contactDialogRef = useRef<HTMLDialogElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const openContactDialog = () => { setMenuOpen(false); contactDialogRef.current?.showModal(); };
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const trackWhatsAppClick = (
    buttonLocation: "hero" | "header" | "portfolio" | "final_cta" | "floating_button",
    linkText: string,
  ) => {
    trackEvent("click_whatsapp", {
      button_location: buttonLocation,
      page_path: window.location.pathname,
      link_text: linkText,
    });
  };

  useEffect(() => {
    // Native dialogs already support Escape; this listener only dismisses backdrop clicks.
    const dialog = contactDialogRef.current;
    const dismissBackdrop = (event: MouseEvent) => {
      if (event.target !== dialog || !dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    };
    dialog?.addEventListener("click", dismissBackdrop);
    return () => dialog?.removeEventListener("click", dismissBackdrop);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));
    let frame: number | null = null;
    const updateProgress = () => {
      frame = null;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${ratio})`;
    };
    const scheduleProgress = () => {
      if (frame === null) frame = requestAnimationFrame(updateProgress);
    };
    window.addEventListener("scroll", scheduleProgress, { passive: true });
    window.addEventListener("resize", scheduleProgress, { passive: true });
    updateProgress();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleProgress);
      window.removeEventListener("resize", scheduleProgress);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);


  return (
    <>
      <SitePreloader />
      <dialog ref={contactDialogRef} className="k7-contact-dialog" aria-label="Fale conosco">
        <div className="k7-contact-dialog-inner">
          <button type="button" className="k7-contact-dialog-close" aria-label="Fechar formulário" onClick={() => contactDialogRef.current?.close()}>×</button>
          <HeroLeadForm placement="modal" />
        </div>
      </dialog>
      <main>
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>

      <div className="ticker" aria-label="Diferenciais K7 Sites"><div className="ticker-track">
        {Array.from({ length: 2 }).map((_, group) => <div className="ticker-group" key={group} aria-hidden={group === 1}><span>DESIGN QUE CONVENCE</span><i /><span>TEXTO QUE VENDE</span><i /><span>CELULAR PERFEITO</span><i /><span>FEITO SOB MEDIDA</span><i /></div>)}
      </div></div>

      <header className="site-header">
        <a className="brand header-brand" href="#inicio" aria-label="K7 Sites — início"><Image src="/k7-preloader-logo.png" alt="K7 Sites" width={84} height={87} priority /></a>
        <nav className={menuOpen ? "nav is-open" : "nav"} aria-label="Navegação principal">
          <a href="#servicos" onClick={() => setMenuOpen(false)}>Serviços</a><a href="#projetos" onClick={() => setMenuOpen(false)}>Projetos</a><a href="#processo" onClick={() => setMenuOpen(false)}>Processo</a><a href="#sobre" onClick={() => setMenuOpen(false)}>Sobre</a><a href="#faq" onClick={() => setMenuOpen(false)}>Dúvidas</a><button type="button" className="nav-contact-link" onClick={openContactDialog}>Fale conosco</button><a className="nav-mobile-cta" href="#orcamento" onClick={() => setMenuOpen(false)}>Quero meu orçamento</a>
        </nav>
        <button type="button" className="header-cta" onClick={openContactDialog}>Solicitar orçamento <Arrow /></button>
        <button className="menu-button" type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
      </header>



      <section className="hero" id="inicio">
        <div className="hero-grid" aria-hidden="true" /><div className="hero-glow" aria-hidden="true" />
        <div className="container hero-layout" id="conteudo">
          <div className="hero-copy">
            <p className="eyebrow enter"><span /> PARA EMPRESAS E PROFISSIONAIS QUE QUEREM VENDER MAIS</p>
            <h1 className="enter delay-1" aria-label="Seu site precisa trazer clientes. Não só existir.">
              {heroTitleWords.map((word, wordIndex) => {
                const characterOffset = heroTitleWords.slice(0, wordIndex).reduce((total, item) => total + item.text.length, 0);
                return <span className={`hero-title-word${word.accent ? " is-accent" : ""}${wordIndex < heroTitleWords.length - 1 ? " has-space" : ""}`} key={word.text}>{Array.from(word.text).map((character, characterIndex) => <span className="hero-title-character" style={{ animationDelay: `${280 + (characterOffset + characterIndex) * 34}ms` }} key={`${word.text}-${characterIndex}`}>{character}</span>)}</span>;
              })}
            </h1>
            <p className="hero-lead enter delay-2">Landing pages, sites e sistemas sob medida, feitos para transformar visitante em pedido de orçamento. Você fala direto com quem desenvolve e recebe um projeto pensado para o seu negócio, não um modelo pronto.</p>
            <div className="hero-actions enter delay-3"><button type="button" className="button button-primary" onClick={openContactDialog}>Quero meu orçamento <Arrow /></button><a className="button button-ghost" href="#projetos">Ver projetos <Arrow diagonal /></a></div>
            <ul className="hero-benefits enter delay-4"><li><Check /> Orçamento sem compromisso</li><li><Check /> Atendimento direto com quem desenvolve</li><li><Check /> Hospedagem e manutenção disponíveis</li></ul>
          </div>
          <div className="hero-device-stage enter delay-2" aria-label="Mockup ilustrativo de site responsivo em notebook e celular">
  <div className="hero-device-aura" aria-hidden="true" />
  <div className="hero-laptop"><div className="hero-laptop-display">
    <div className="hero-device-browser"><span/><span/><span/><small>k7sites.com.br</small></div>
    <div className="hero-barber-preview"><Image src="/project-stream/barbearia.png" alt="Prévia do projeto de barbearia da galeria" fill sizes="(max-width: 860px) 95vw, 650px" className="hero-barber-preview-image" /></div>
  </div><div className="hero-laptop-base"><div className="hero-laptop-notch"/></div></div>
  <div className="hero-phone"><div className="hero-phone-camera"/><div className="hero-phone-screen hero-phone-barber-screen"><Image src="/project-stream/barbearia.png" alt="Prévia mobile do projeto de barbearia" fill sizes="180px" className="hero-barber-preview-image" /></div></div>
  <div className="hero-device-caption"><span className="hero-device-caption-dot"/> DESIGN RESPONSIVO <span>·</span> DESKTOP + MOBILE</div>
</div>
        </div>
        <div className="hero-footer container"><span>ROLE PARA DESCOBRIR</span><span className="scroll-line" /><p>Estratégia <i>•</i> Design <i>•</i> Tecnologia</p></div>
      </section>

      <section className="signal-strip" aria-label="Resultados e diferenciais da K7 Sites"><div className="container signal-grid">
        <CounterStat value={200} suffix="+" label="Sites criados" />
        <CounterStat value={40} suffix="+" label="Nichos atendidos" />
        <CounterStat value={48} suffix="h" label="Entrega ágil" />
        <CounterStat value={100} suffix="%" label="Responsivo e rápido" />
      </div></section>


      <section className="home-performance-art" aria-label="Indicadores de desempenho de uma landing page">
        <div className="container">
          <div className="home-performance-art-scroll">
            <Image
              src="/landing-page-profissional-auto-desenpenho.webp"
              alt="Arte com indicadores de uma landing page: desempenho 98, acessibilidade 96, práticas recomendadas 99, SEO 100 e navegação agêntica 2 de 2."
              width={2048}
              height={682}
              sizes="(max-width: 620px) 900px, (max-width: 1228px) calc(100vw - 48px), 1180px"
            />
          </div>
          <p className="home-performance-art-hint">Deslize para ver todos os indicadores.</p>
        </div>
      </section>

      <section className="niche-showcase" aria-labelledby="niche-showcase-title">
        <div className="container">
          <div className="section-heading centered niche-heading reveal">
            <p className="eyebrow"><span /> O SEU SEGMENTO TAMBÉM</p>
            <h2 id="niche-showcase-title">Seja qual for o seu negócio, <em>seu site pode vender mais.</em></h2>
            <p>Saúde, estética, advocacia, barbearia, gastronomia, cursos, higienização e muito mais. Cada projeto nasce do seu público e da sua oferta, nunca de um modelo pronto.</p>
          </div>
        </div>
        <div className="container niche-deck-shell reveal">
          <TumbleDeckShowcase cards={nicheDeckCards} className="niche-deck" aspect={2.6} mobileAspect={1.5} widthFraction={1} mobileWidthFraction={1} heightFraction={0.72} ariaLabel="Mockups demonstrativos de sites por segmento" />
        </div>
        <div className="container">
          <ul className="niche-list" aria-label="Nichos representados">
            {nicheLabels.map((label) => <li key={label}>{label}</li>)}
          </ul>
          <p className="niche-caption">Projetos demonstrativos que mostram o que é possível criar para o seu segmento.</p>
          <nav className="niche-segment-links" aria-label="Páginas por segmento"><span>Sites para:</span>{segmentPages.map((page) => <a key={page.href} href={page.href}>{page.label}</a>)}</nav>
        </div>
      <div className="k7-section-cta"><button type="button" className="k7-section-cta-button" onClick={openContactDialog}>Solicitar orçamento <Arrow /></button></div></section>

      <section className="section problems" id="diagnostico"><div className="container">
        <div className="section-heading reveal"><p className="eyebrow dark"><span /> O QUE ESTÁ CUSTANDO CLIENTES</p><h2>Se o cliente não encontra você, <em>ele encontra o concorrente.</em></h2><p>Antes de chamar, o cliente pesquisa no Google e olha o seu site. Se ele for lento, confuso ou desatualizado, a decisão acontece em segundos, e não a seu favor. Cada projeto da K7 é construído para virar esse jogo.</p></div>
        <div className="problem-grid">{deliveries.map((item) => <article className="problem-card reveal" key={item.title}><span className="problem-icon" aria-hidden="true">{item.icon}</span><b>{item.title}</b><p>{item.text}</p></article>)}</div>
      </div><div className="k7-section-cta"><button type="button" className="k7-section-cta-button" onClick={openContactDialog}>Solicitar orçamento <Arrow /></button></div></section>

      <section className="impact-band"><div className="container impact-layout reveal"><p>CLAREZA, DESIGN E ESTRATÉGIA</p><div><strong>CLAREZA</strong><span>para explicar</span></div><i>+</i><div><strong>DESIGN</strong><span>para valorizar</span></div><i>+</i><div><strong>ESTRATÉGIA</strong><span>para converter</span></div></div></section>

      <section className="section services" id="servicos"><div className="container">
        <div className="section-heading split reveal"><div><p className="eyebrow"><span /> SOLUÇÕES K7 SITES</p><h2>Do primeiro clique <em>ao cliente fechado.</em></h2></div><p>Escolha o que o seu negócio precisa agora. Ficou em dúvida? Peça um orçamento e indicamos o formato certo, sem empurrar o mais caro.</p></div>
        <div className="service-grid">{services.map((service) => <article className="service-card service-offer reveal" key={service.number}><div className="service-media"><Image src={serviceImages[service.icon].src} alt={serviceImages[service.icon].alt} fill sizes="(max-width: 620px) 100vw, (max-width: 1040px) 50vw, 380px" /><span>{service.number}</span></div><small>{service.tag}</small><h3>{service.title}</h3><p>{service.text}</p>{service.href && <a className="text-link service-more" href={service.href}>Conhecer o serviço <Arrow /></a>}<ul className="service-benefits">{service.benefits.map((benefit) => <li key={benefit}><Check />{benefit}</li>)}</ul><button type="button" className="button button-primary service-cta" onClick={openContactDialog} aria-label={`Solicitar orçamento de ${service.title.toLowerCase()}`}>Solicitar orçamento <Arrow /></button></article>)}</div>
      </div><div className="k7-section-cta"><button type="button" className="k7-section-cta-button" onClick={openContactDialog}>Solicitar orçamento <Arrow /></button></div></section>

      <section className="section process" id="processo"><div className="container">
        <div className="section-heading centered process-intro reveal"><p className="eyebrow"><span /> COMO FUNCIONA</p><h2>Simples do primeiro contato <em>até o projeto no ar.</em></h2><p>Sem enrolação e sem surpresa: você sabe o que acontece em cada etapa e acompanha tudo de perto.</p><button type="button" className="text-link" onClick={openContactDialog}>Falar sobre meu projeto <Arrow /></button></div>
        <div className="timeline process-timeline">{[["01", "Diagnóstico", "Entendemos seu objetivo, público, oferta, referências e necessidades técnicas."], ["02", "Estratégia e conteúdo", "Organizamos a jornada da página e definimos a mensagem principal de cada seção."], ["03", "Design e desenvolvimento", "Criamos a identidade visual da página e construímos a experiência responsiva."], ["04", "Revisão e publicação", "Aplicamos os ajustes previstos, validamos a navegação e orientamos sobre a entrega."]].map(([number, title, text]) => <article className="timeline-item reveal" key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div><i><Check /></i></article>)}</div>
      </div><div className="k7-section-cta"><button type="button" className="k7-section-cta-button" onClick={openContactDialog}>Solicitar orçamento <Arrow /></button></div></section>

      <HomeProjectsSection />

      <section className="conversion-block"><div className="container"><div className="conversion-card reveal"><div className="conversion-grid" aria-hidden="true" /><div className="conversion-layout"><div><p className="eyebrow"><span /> QUEM VÊ SEU SITE VÊ SEU NEGÓCIO</p><h2>Cada visitante que sai sem chamar <em>é um cliente a menos.</em></h2></div><div><p>Conte em poucos passos o que você precisa e receba uma orientação clara sobre o melhor caminho para o seu negócio.</p><button type="button" className="button button-light" onClick={openContactDialog}>Quero meu orçamento <Arrow /></button></div></div></div></div></section>

      <section className="section about" id="sobre"><div className="container">
        <div className="section-heading centered reveal"><p className="eyebrow"><span /> SOBRE A K7 SITES</p><h2>Estratégia, design e código <em>trabalhando pelo seu negócio.</em></h2><p>A K7 Sites cria landing pages, sites e sistemas sob medida para empresas e profissionais que querem passar confiança, receber mais contatos e organizar o atendimento.</p></div>
        <div className="about-layout"><div className="about-art reveal"><div className="metal-k">K<span>7</span></div><div className="about-caption"><b>Design com intenção.</b><span>Construção com cuidado.</span></div></div>
        <div className="about-copy reveal"><p>Cada projeto une organização de conteúdo, direção visual e desenvolvimento responsivo, sem modelos genéricos que fazem todo mundo parecer igual.</p><div className="principles"><div><strong>01</strong><span><b>Clareza antes de efeito</b>Todo elemento precisa ajudar a mensagem.</span></div><div><strong>02</strong><span><b>Visual com personalidade</b>Identidade que combina com seu posicionamento.</span></div><div><strong>03</strong><span><b>Parceria próxima</b>Comunicação simples durante todo o projeto.</span></div></div></div></div>
      </div><div className="k7-section-cta"><button type="button" className="k7-section-cta-button" onClick={openContactDialog}>Solicitar orçamento <Arrow /></button></div></section>

      {/* Seção do profissional temporariamente desativada; código preservado para reativação.
      <section className="section specialist" aria-labelledby="specialist-title"><div className="container">
        <div className="section-heading centered reveal"><h2 id="specialist-title">Você fala direto com <em>quem cria o seu site.</em></h2></div>
        <div className="specialist-grid">
          <article className="specialist-main-card reveal">
            <div className="specialist-card-art" aria-hidden="true" />
            <div className="specialist-profile">
              <div className="specialist-avatar"><Image src="/kassio-kennedy/kassio-kennedy-perfil.jpg" alt="Retrato de Kassio Kennedy" fill sizes="128px" quality={90} /></div>
              <div><h3>Kassio Kennedy</h3><p>Engenheiro de software com mais de 200 projetos entregues. Une programação, estratégia e design para criar sites rápidos, responsivos e preparados para o Google.</p></div>
            </div>
            <div className="specialist-technologies">
              <h3>Tecnologias utilizadas</h3>
              <ul>{technologies.map((technology) => <li key={technology.name} title={technology.name}><Image src={technology.icon} alt="" width={30} height={30} aria-hidden="true" /><span>{technology.name}</span></li>)}</ul>
            </div>
          </article>
          <article className="specialist-photo-card reveal">
            <Image src="/kassio-kennedy/kassio-kennedy-desenvolvimento.jpg" alt="Kassio Kennedy em seu espaço de trabalho com um notebook" fill sizes="(max-width: 860px) 100vw, 390px" quality={90} />
            <div className="specialist-photo-copy"><h3>Desenvolvimento Web</h3><div><span aria-label="5 de 5 estrelas">★★★★★</span><small>+200 projetos</small></div></div>
          </article>
        </div>
        <div className="specialist-intro reveal">
          <p>Sem intermediários e sem repasse de atendimento. Quem entende o seu briefing é quem constrói o site.</p>
          <p>Cada projeto é pensado para unir <em>clareza, design e desempenho</em> ao objetivo do seu negócio.</p>
        </div>
      </div><div className="k7-section-cta"><button type="button" className="k7-section-cta-button" onClick={openContactDialog}>Solicitar orçamento <Arrow /></button></div></section>
      */}

      <section className="section proof" id="depoimentos"><div className="container">
        <div className="section-heading centered reveal"><p className="eyebrow dark"><span /> CLIENTES REAIS</p><h2>Quem já contratou <em>conta como foi.</em></h2><p>Avaliações publicadas pelos próprios clientes no Google. <a href={googleReviewsLink} target="_blank" rel="noopener noreferrer">Ver avaliações na fonte ↗</a></p></div>
        <TestimonialsSlider />
      </div></section>

      <section className="section pricing" id="investimento" style={{ display: "none" }}><div className="pricing-rockets" aria-hidden="true">{Array.from({ length: 12 }).map((_, index) => <span key={index}>🚀</span>)}</div><div className="container">
        <div className="section-heading centered reveal"><p className="eyebrow"><span /> INVESTIMENTO</p><h2>Escolha o projeto <em>que cabe no seu objetivo.</em></h2><p>Compare as opções e peça seu orçamento sem compromisso.</p></div>
        <div className="pricing-grid">{[
          { name: "FLASH START", subtitle: "1 PÁGINA", price: "R$ 399,00", delivery: "APENAS 3 DIAS ÚTEIS", icon: "rocket", features: ["Landing page de alta conversão", "Design moderno e responsivo", "Hospedagem inclusa (1º ano)", "SEO local configurado", "Integração com WhatsApp", "Formulário de captação"] },
          { name: "FLASH PRO", subtitle: "ATÉ 5 PÁGINAS", price: "R$ 699,00", delivery: "7 DIAS ÚTEIS", icon: "rocket", features: ["Site institucional completo", "Assistente de IA no site", "Design exclusivo e responsivo", "Hospedagem inclusa (1º ano)", "SEO avançado", "Galeria de serviços", "Integração WhatsApp + formulário"] },
          { name: "FLASH COMMERCE", subtitle: "ATÉ 8 PÁGINAS", price: "R$ 1.499,00", delivery: "7 DIAS ÚTEIS", icon: "cart", features: ["Loja completa com até 8 páginas", "Carrinho e checkout integrado", "Pix, cartão e boleto", "Notificação de pedidos no WhatsApp", "Design exclusivo e responsivo", "Hospedagem inclusa (1º ano)", "SEO avançado"] },
        ].map((plan, index) => <article className={`price-card flash-plan flash-plan-${index + 1} ${index === 1 ? "featured " : ""}reveal`} key={plan.name}>
          {index === 1 && <span className="recommended">MAIS POPULAR</span>}
          <div className="flash-plan-icon" aria-hidden="true">{plan.icon === "rocket" ? <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M25 40C31 22 42 12 56 8c0 16-8 30-25 39l-6-7Z"/><path d="M25 40 17 48l-1-12-9-2c3-8 9-13 18-15M31 47l-1 10 9-9M20 45l-9 9M16 51l-7 7"/><circle cx="43" cy="23" r="5"/></svg> : <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M7 12h8l7 30h29l7-23H18M23 47h27"/><circle cx="27" cy="54" r="3"/><circle cx="47" cy="54" r="3"/></svg>}</div>
          <h3>{plan.name}</h3><p className="flash-plan-subtitle">{plan.subtitle}</p>
          <div className="price"><span>INVESTIMENTO A PARTIR DE</span>{plan.price}</div>
          <div className="flash-plan-delivery"><span aria-hidden="true">⚡</span><div>ENTREGA EM {index === 0 ? "" : "ATÉ "}<strong>{plan.delivery}</strong></div></div>
          <ul>{plan.features.map((feature) => <li key={feature}><Check />{feature}</li>)}</ul>
          <button type="button" className={index === 1 ? "button button-primary" : "button button-ghost"} onClick={openContactDialog}>Solicitar orçamento <Arrow /></button>
        </article>)}</div>
        <p className="payment-note reveal"><Check /> Pagamento: 50% para iniciar o projeto e 50% na conclusão.</p>
      </div><div className="k7-section-cta"><button type="button" className="k7-section-cta-button" onClick={openContactDialog}>Solicitar orçamento <Arrow /></button></div></section>

      <section className="section faq" id="faq"><div className="container">
        <div className="section-heading centered reveal"><p className="eyebrow dark"><span /> DÚVIDAS FREQUENTES</p><h2>Ainda tem <em>dúvida?</em></h2><p>Veja as respostas mais importantes antes de começar. Se precisar, fale diretamente com a K7 Sites.</p></div>
        <div className="accordion faq-accordion">{faqs.map(([question, answer], index) => <article className={openFaq === index ? "faq-item is-open" : "faq-item"} key={question}><button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>0{index + 1}</span>{question}<i>{openFaq === index ? "−" : "+"}</i></button><div className="faq-answer"><p>{answer}</p></div></article>)}</div>
      </div><div className="k7-section-cta"><button type="button" className="k7-section-cta-button" onClick={openContactDialog}>Solicitar orçamento <Arrow /></button></div></section>

      <section className="section contact" id="orcamento"><div className="contact-glow" aria-hidden="true" /><div className="container">
        <div className="section-heading centered contact-heading reveal"><p className="eyebrow"><span /> ORÇAMENTO SEM COMPROMISSO</p><h2>Vamos colocar seu projeto <em>no ar?</em></h2><p>Conte em poucos passos o que você precisa. Analisamos o seu caso e respondemos com a melhor indicação de formato e um orçamento claro, sem compromisso.</p></div>
        <div className="contact-layout contact-layout-single"><div className="form-shell reveal"><HeroLeadForm placement="contact" /></div></div>
      </div></section>

      <section className="final-cta"><div className="container"><div className="final-cta-card reveal"><div className="final-orbit" aria-hidden="true" /><div className="final-cta-content"><div className="mini-logo"><Image src="/k7-logo.png" alt="K7 Sites" width={70} height={70} /></div><p>LANDING PAGES, SITES E SISTEMAS</p><h2>Cada dia sem um site que convence é um cliente indo para a concorrência.</h2><button type="button" className="k7-section-cta-button" onClick={openContactDialog}>Quero meu orçamento <Arrow /></button></div></div></div></section>


      </main>
    </>
  );
}

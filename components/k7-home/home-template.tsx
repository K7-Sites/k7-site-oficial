"use client";

import Image, { getImageProps } from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { useRef, useState } from "react";
import { HeroLeadForm } from "@/components/hero-lead-form";
import {
  Arrow, Check, Counter, Cta, Footer, LangSwitch, Marquee, NicheTypewriter, Pill, ProjectCard, Star,
  indicators, pillarIcons, projects, reviewsUrl, ReviewsSlider, technologies, useLp3Page, whatsappBase,
  type Project,
} from "@/components/k7-landing/landing-template";
import { WhatsappWidget } from "@/components/k7-landing/whatsapp-widget";
import { TumbleDeckShowcase, type TumbleCard } from "@/components/ui/tumble-deck-showcase";
import { trackEvent } from "@/lib/analytics";
import { homeDict, homeFaq } from "./home-content";

const whatsappText = {
  pt: "Olá! Vim pelo site da K7 Sites e gostaria de pedir um orçamento.",
  en: "Hi! I came from the K7 Sites website and I'd like a quote.",
};

// Deck de mockups demonstrativos da seção de nichos. Passa pelo otimizador do
// next/image (srcset); o deck troca o src dos slots em tempo de execução.
const nicheDeckSizes = "(max-width: 620px) 92vw, 1280px";
const nicheDeck = [
  { src: "/niche-premium/dentista/criacao-de-landing-pages-dentistas.webp", pt: "dentistas", en: "dentists" },
  { src: "/niche-premium/eletricista/criacao-de-landing-pages-sites-para-eletricistas.webp", pt: "eletricistas", en: "electricians" },
  { src: "/niche-premium/harmonizacao/harmonizacao-facial-sites-landing-pages.webp", pt: "harmonização facial", en: "facial aesthetics" },
  { src: "/niche-premium/higienizacao/higienizacao-de-estofado-site-landing-pages-profissionais.webp", pt: "higienização de estofados", en: "upholstery cleaning" },
  { src: "/niche-premium/psicologia/landing-pages-psicologos.webp", pt: "psicólogos", en: "psychologists" },
  { src: "/niche-premium/dentista/landing-pages-dentistas-hero.webp", pt: "dentistas", en: "dentists" },
  { src: "/niche-premium/eletricista/site-lp-eletricista.webp", pt: "eletricistas", en: "electricians" },
  { src: "/niche-premium/harmonizacao/sites-landing-pages-harmonizacao.webp", pt: "harmonização facial", en: "facial aesthetics" },
  { src: "/niche-premium/higienizacao/higienizacao-de-estofados-sites-landing-pages-profissionais.webp", pt: "higienização de estofados", en: "upholstery cleaning" },
  { src: "/niche-premium/psicologia/site-psicologos.webp", pt: "psicólogos", en: "psychologists" },
];
const nicheDeckImages = nicheDeck.map(({ src }) => getImageProps({ src, alt: "", width: 1536, height: 1024, sizes: nicheDeckSizes, quality: 75 }).props);
const nicheDeckCards: Record<"pt" | "en", TumbleCard[]> = {
  pt: nicheDeck.map((item, i) => ({ src: nicheDeckImages[i].src, srcSet: nicheDeckImages[i].srcSet, sizes: nicheDeckSizes, alt: `Mockup demonstrativo de site para ${item.pt} no computador e no celular` })),
  en: nicheDeck.map((item, i) => ({ src: nicheDeckImages[i].src, srcSet: nicheDeckImages[i].srcSet, sizes: nicheDeckSizes, alt: `Sample website mockup for ${item.en} on desktop and mobile` })),
};
const nicheDeckLabels = {
  pt: { region: "Mockups demonstrativos de sites por segmento", labels: undefined },
  en: {
    region: "Sample website mockups by industry",
    labels: { button: "Next mockup. Click, drag, scroll or use the arrow keys to browse.", hintIdle: "Click or drag to browse", hintActive: "Scroll, drag or use the arrows · Esc releases the page", item: "Mockup" },
  },
};

/**
 * Homepage no layout v3: hub da marca. Mantém o menu completo e os links
 * internos para todas as páginas de serviço e de nicho (SEO), reaproveitando
 * os componentes das landing pages (hero com digitação, botões shiny, portfólio
 * com ampliação, PT/EN, footer e WhatsApp flutuante com CRM).
 */
export function HomeTemplate() {
  const contactDialogRef = useRef<HTMLDialogElement>(null);
  const projectDialogRef = useRef<HTMLDialogElement>(null);
  const { lang, changeLang, pastHero } = useLp3Page([contactDialogRef, projectDialogRef]);
  const t = homeDict[lang];
  const h = t.home;
  const faqList = homeFaq[lang];
  const whatsapp = whatsappBase + encodeURIComponent(whatsappText[lang]);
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
  const formCopy = { kicker: t.form.cardKicker, title: t.form.cardTitle, description: "", submitLabel: t.form.submit };

  return <>
    <main className="lp3-page k7h-page" id="inicio">
      <a className="k7h-skip" href="#conteudo">{lang === "en" ? "Skip to content" : "Ir para o conteúdo"}</a>

      <dialog ref={contactDialogRef} className="lp3-dialog" aria-label={t.form.modalAria}>
        <div className="lp3-dialog-inner">
          <button type="button" className="lp3-dialog-close" aria-label={t.form.modalClose} onClick={() => contactDialogRef.current?.close()}>×</button>
          <HeroLeadForm placement="lp-modal" locale={lang} copy={formCopy} />
        </div>
      </dialog>

      <dialog ref={projectDialogRef} className="lp3-dialog lp3-lightbox" aria-label={zoomed ? (lang === "en" ? zoomed.labelEn : zoomed.label) : t.portfolio.pill} onClose={() => setZoomed(null)}>
        {zoomed && <div className="lp3-lightbox-inner">
          <button type="button" className="lp3-dialog-close" aria-label={t.portfolio.close} onClick={() => projectDialogRef.current?.close()}>×</button>
          <div className="lp3-lightbox-shot"><Image src={zoomed.src} alt={t.portfolio.previewBig + " " + (lang === "en" ? zoomed.labelEn : zoomed.label)} fill sizes="(max-width: 1100px) 94vw, 1040px" /></div>
          <div className="lp3-lightbox-meta"><div><strong>{lang === "en" ? zoomed.labelEn : zoomed.label}</strong><p>{lang === "en" ? zoomed.descriptionEn : zoomed.description}</p></div></div>
        </div>}
      </dialog>

      <div className="lp3-progress" aria-hidden="true" />

      <header className="lp3-header">
        <a className="lp3-brand" href="#inicio" aria-label={t.homeAria}><Image src="/k7-preloader-logo.png" alt="K7 Sites" width={84} height={87} priority /></a>
        <nav id="lp3-nav" className={menuOpen ? "lp3-nav is-open" : "lp3-nav"} aria-label={t.navAria}>
          <a href="#servicos" onClick={closeMenu}>{h.nav.services}</a>
          <a href="#nichos" onClick={closeMenu}>{h.nav.niches}</a>
          <a href="#portfolio" onClick={closeMenu}>{h.nav.portfolio}</a>
          <a href="#processo" onClick={closeMenu}>{h.nav.method}</a>
          <a href="#sobre" onClick={closeMenu}>{h.nav.about}</a>
          <a href="#faq" onClick={closeMenu}>{h.nav.faq}</a>
        </nav>
        <LangSwitch lang={lang} onChange={changeLang} label={t.langLabel} />
        <Cta location="header" onOpen={openContactDialog}>{t.cta}</Cta>
        <button className={menuOpen ? "lp3-menu is-open" : "lp3-menu"} type="button" aria-label={menuOpen ? t.menuClose : t.menuOpen} aria-expanded={menuOpen} aria-controls="lp3-nav" onClick={() => setMenuOpen(v => !v)}><span /><span /></button>
      </header>

      {/* HERO */}
      <section className="lp3-hero" aria-labelledby="lp3-hero-title" id="conteudo">
        <div className="lp3-hero-grid" aria-hidden="true" />
        <div className="lp3-hero-glow" aria-hidden="true" />
        <div className="lp3-towers is-left" aria-hidden="true"><div className="lp3-tower t1" /><div className="lp3-tower t2" /></div>
        <div className="lp3-towers is-right" aria-hidden="true"><div className="lp3-tower t2" /><div className="lp3-tower t1" /></div>
        <div className="lp3-hero-content">
          <p className="lp3-hero-eyebrow lp3-anim-down"><span className="lp3-dot" aria-hidden="true" /><NicheTypewriter t={t.hero} key={lang} /></p>
          <h1 id="lp3-hero-title" className="lp3-anim-up" style={{ animationDelay: "120ms" }}><span className="lp3-line">{t.hero.l1}</span> <span className="lp3-line">{t.hero.l2}</span> <span className="lp3-muted">{t.hero.l3}</span></h1>
          <p className="lp3-hero-text lp3-anim-up" style={{ animationDelay: "240ms" }}>{t.hero.text}</p>
          <div className="lp3-hero-actions lp3-anim-up" style={{ animationDelay: "360ms" }}>
            <Cta location="hero" onOpen={openContactDialog}>{t.cta}</Cta>
            <a className="lp3-btn lp3-btn-ghost" href="#portfolio"><span className="lp3-btn-label">{t.hero.secondary}</span><i aria-hidden="true"><Arrow /></i></a>
          </div>
        </div>
      </section>

      <div className="lp3-stack">
        {/* PROVA: AVALIAÇÕES DO GOOGLE */}
        <section className="lp3-section lp3-white lp3-curtain" id="depoimentos" aria-labelledby="k7h-reviews-title">
          <div className="lp3-wrap lp3-split-head">
            <div className="lp3-reveal"><Pill light>{h.proof.pill}</Pill><h2 id="k7h-reviews-title">{h.proof.title} <span className="lp3-muted">{h.proof.muted}</span></h2></div>
            <a className="lp3-google-badge lp3-reveal" href={reviewsUrl} target="_blank" rel="noreferrer" style={{ "--d": "120ms" } as CSSProperties}>
              <span className="lp3-google-g"><Image src="/technologies/google.svg" alt="" width={26} height={26} /></span>
              <span><b aria-label={t.reviews.stars}>★★★★★</b><small>{t.reviews.badge}</small></span>
            </a>
          </div>
          <div className="lp3-reveal">
            <ReviewsSlider t={t.reviews} />
          </div>
        </section>

        {/* PROVA: NÚMEROS */}
        <section className="lp3-section lp3-dark" aria-labelledby="lp3-numbers-title">
          <div className="lp3-wrap">
            <div className="lp3-center-head lp3-reveal"><Pill>{t.numbers.pill}</Pill><h2 id="lp3-numbers-title">{t.numbers.title} <span className="lp3-muted">{t.numbers.muted}</span></h2></div>
            <div className="lp3-indicators">{indicators.map((item, index) => <Counter {...item} label={t.numbers.items[index]} key={item.value} />)}</div>
          </div>
        </section>

        <section className="lp3-strip" aria-label={t.stripAria}>
          <Marquee duration={36}>{t.strip.map(item => <span className="lp3-strip-item" key={item}><Star />{item}</span>)}</Marquee>
        </section>

        {/* SERVIÇOS */}
        <section className="lp3-section lp3-ice" id="servicos" aria-labelledby="k7h-services-title">
          <div className="lp3-wrap">
            <div className="lp3-center-head lp3-reveal"><Pill light>{h.services.pill}</Pill><h2 id="k7h-services-title">{h.services.title} <span className="lp3-muted">{h.services.muted}</span></h2><p>{h.services.text}</p></div>
            <div className="k7h-services">{h.services.cards.map(card => {
              const featured = card.id === "system";
              return <article className={"k7h-service" + (featured ? " is-featured" : "")} key={card.id}>
                <div className="k7h-service-media"><Image className="k7h-service-img" src={card.image} alt={card.imageAlt} width={720} height={450} sizes="(max-width: 620px) calc(100vw - 54px), (max-width: 1040px) 46vw, 300px" />{card.badge && <span className="lp3-plan-badge">{card.badge}</span>}</div>
                <div className="k7h-service-body">
                  <small>{card.tag}</small>
                  <h3>{card.name}</h3>
                  <p>{card.description}</p>
                  <ul>{card.items.map(item => <li key={item}><Check />{item}</li>)}</ul>
                  <p className="k7h-service-price">{card.price}</p>
                  <button type="button" className={"lp3-btn k7h-service-cta " + (featured ? "lp3-btn-primary" : "lp3-btn-dark")} aria-label={h.services.cta + ": " + card.name} onClick={() => {
                    trackEvent("click_cta_service", { page_path: window.location.pathname, button_location: "service_" + card.id, link_text: h.services.cta });
                    openContactDialog();
                  }}><span className="lp3-btn-label">{h.services.cta}</span><i aria-hidden="true"><Arrow /></i></button>
                  {card.href && <Link className="lp3-text-link k7h-service-more" href={card.href}>{h.services.more} <Arrow /></Link>}
                </div>
              </article>;
            })}</div>
            <div className="k7h-extras lp3-reveal"><p>{h.services.extrasTitle}</p><ul>{h.services.extras.map(item => <li key={item}><Star />{item}</li>)}</ul></div>
            <p className="lp3-plans-note lp3-reveal">{t.plans.note}</p>
          </div>
        </section>

        {/* NICHOS ATENDIDOS */}
        <section className="lp3-section lp3-dark" id="nichos" aria-labelledby="k7h-niches-title">
          <div className="lp3-wrap">
            <div className="lp3-split-head">
              <div className="lp3-reveal"><Pill>{h.niches.pill}</Pill><h2 id="k7h-niches-title">{h.niches.title} <span className="lp3-muted">{h.niches.muted}</span></h2></div>
              <p className="lp3-reveal" style={{ "--d": "120ms" } as CSSProperties}>{h.niches.text}</p>
            </div>
            <div className="k7h-niche-deck lp3-reveal">
              <TumbleDeckShowcase key={lang} cards={nicheDeckCards[lang]} aspect={2.6} mobileAspect={1.5} widthFraction={1} mobileWidthFraction={1} heightFraction={0.72} className="niche-deck" ariaLabel={nicheDeckLabels[lang].region} labels={nicheDeckLabels[lang].labels} />
            </div>
            <ul className="k7h-niches">
              {h.niches.items.map((niche, index) => <li className="k7h-niche lp3-reveal" style={{ "--d": (index % 4) * 80 + "ms" } as CSSProperties} key={niche.key}>
                <div className="k7h-niche-media"><Image src={niche.image} alt="" fill sizes="(max-width: 620px) 92vw, (max-width: 1040px) 46vw, 300px" /></div>
                <div className="k7h-niche-body">
                  <h3><Link href={niche.href} className="k7h-niche-link">{niche.title}</Link></h3>
                  <p>{niche.text}</p>
                  <div className="k7h-niche-actions">
                    <span className="k7h-niche-cta" aria-hidden="true">{h.niches.site} <Arrow /></span>
                    <Link href={niche.landingHref} className="k7h-niche-secondary">{h.niches.landing}</Link>
                  </div>
                </div>
              </li>)}
              <li className="k7h-niche is-other lp3-reveal" style={{ "--d": "240ms" } as CSSProperties}>
                <div className="k7h-niche-body">
                  <span className="k7h-niche-icon" aria-hidden="true"><Star /></span>
                  <h3>{h.niches.otherTitle}</h3>
                  <p>{h.niches.otherText}</p>
                  <div className="k7h-niche-actions"><Cta location="niches" onOpen={openContactDialog}>{t.cta}</Cta></div>
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* PORTFÓLIO */}
        <section className="lp3-section lp3-white" id="portfolio" aria-labelledby="lp3-portfolio-title">
          <div className="lp3-wrap lp3-split-head">
            <div className="lp3-reveal"><Pill light>{t.portfolio.pill}</Pill><h2 id="lp3-portfolio-title">{t.portfolio.title} <span className="lp3-muted">{t.portfolio.muted}</span></h2></div>
            <p className="lp3-reveal" style={{ "--d": "120ms" } as CSSProperties}>{t.portfolio.text}</p>
          </div>
          <div className="lp3-portfolio lp3-reveal">
            <Marquee direction="left" duration={56}>{projects.slice(0, 6).map(project => <ProjectCard project={project} onZoom={openProject} t={t.portfolio} lang={lang} key={project.id} />)}</Marquee>
            <Marquee direction="right" duration={60}>{projects.slice(6).map(project => <ProjectCard project={project} onZoom={openProject} t={t.portfolio} lang={lang} key={project.id} />)}</Marquee>
          </div>
        </section>

        {/* METODOLOGIA E PRAZO */}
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
              return <div className="lp3-reveal" style={{ "--d": index * 50 + "ms" } as CSSProperties} key={index}><div className={open ? "lp3-faq-item is-open" : "lp3-faq-item"}>
                <h3><button type="button" id={"lp3-faq-q" + index} aria-expanded={open} aria-controls={"lp3-faq-a" + index} onClick={() => {
                  setOpenFaq(open ? null : index);
                  if (!open) trackEvent("faq_open", { page_path: window.location.pathname, question: homeFaq.pt[index]?.[0] ?? "" });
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
              <div className="lp3-form-shell lp3-reveal" style={{ "--d": "120ms" } as CSSProperties}><HeroLeadForm placement="lp-contact" locale={lang} copy={formCopy} /></div>
            </div>
          </div>
        </section>

        <Footer t={t.footer} cta={t.cta} onOpen={openContactDialog} />
      </div>

      <button type="button" className="lp3-mobile-cta" onClick={() => {
        trackEvent("click_cta_service", { page_path: window.location.pathname, button_location: "mobile_fixed", link_text: t.mobileCta });
        openContactDialog();
      }}>{t.mobileCta} <Arrow /></button>
      <WhatsappWidget t={t.whats} lift={pastHero} pagePath="/" lang={lang} />
    </main>
  </>;
}

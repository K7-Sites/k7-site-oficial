import type { Metadata } from "next";
import { LandingTemplate, type LandingContent } from "@/components/k7-landing/landing-template";
import { dict } from "@/components/k7-landing/i18n";
import "@/components/k7-landing/landing-template.css";
import { lpFaq, lpFaqEn } from "./content";

const content: LandingContent = {
  pagePath: "/criacao-de-landing-pages",
  dict,
  faq: { pt: lpFaq, en: lpFaqEn },
  whatsappText: { pt: "Olá! Vim pela página de Landing Pages da K7 Sites e gostaria de solicitar um orçamento.", en: "Hi! I came from the K7 Sites Landing Pages page and I'd like a quote." },
};

const canonical = "https://www.k7sites.com.br/criacao-de-landing-pages";
const siteUrl = "https://www.k7sites.com.br/";

export const metadata: Metadata = {
  title: "Criação de Landing Page Profissional a partir de R$ 399 | K7 Sites",
  description: "Criação de landing pages profissionais, rápidas e responsivas para empresas e prestadores de serviço. Projetos personalizados a partir de R$ 399, com foco em apresentação, SEO e contato pelo WhatsApp.",
  keywords: [
    "criação de landing page",
    "criação de landing pages",
    "landing page profissional",
    "landing page para empresas",
    "landing page para captar leads",
    "landing page de vendas",
    "landing page marketing digital",
    "layout landing page",
    "landing page rápida",
    "landing page exemplos",
    "páginas de landing page",
    "criação de site profissional",
    "criação de sites profissionais",
    "desenvolvimento de sites profissionais",
    "landing page preço",
  ],
  alternates: {
    canonical,
    languages: { "pt-BR": canonical },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Criação de Landing Page Profissional | K7 Sites",
    description: "Landing pages personalizadas para empresas e profissionais, com design responsivo, estrutura preparada para SEO e contato direto pelo WhatsApp.",
    url: canonical,
    siteName: "K7 Sites",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "K7 Sites — criação de landing pages profissionais" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Criação de Landing Page Profissional | K7 Sites",
    description: "Landing pages profissionais e responsivas a partir de R$ 399 para empresas e prestadores de serviço.",
    images: ["/og.jpg"],
  },
};


const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: "Criação de Landing Page Profissional",
      description: "Serviço de criação de landing pages profissionais, responsivas e preparadas para SEO pela K7 Sites.",
      inLanguage: "pt-BR",
      isPartOf: { "@type": "WebSite", "@id": `${siteUrl}#website`, name: "K7 Sites", url: siteUrl },
      about: { "@id": `${canonical}#service` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "K7 Sites", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Criação de Landing Pages", item: canonical },
      ],
    },
    {
      "@type": "Service",
      "@id": `${canonical}#service`,
      name: "Criação de Landing Pages Profissionais",
      serviceType: "Criação de landing page",
      description: "Criação de landing pages personalizadas, responsivas e preparadas para SEO, com estrutura de conversão e direcionamento para contato pelo WhatsApp.",
      url: canonical,
      areaServed: { "@type": "Country", name: "Brasil" },
      provider: {
        "@type": "Organization",
        "@id": `${siteUrl}#organization`,
        name: "K7 Sites",
        url: siteUrl,
        email: "k7sites@gmail.com",
        telephone: "+5511992108602",
      },
      offers: {
        "@type": "Offer",
        priceCurrency: "BRL",
        price: "399",
        url: canonical,
        availability: "https://schema.org/InStock",
        description: "Landing pages a partir de R$ 399,00; valor final conforme o escopo do projeto.",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: lpFaq.map(([name, text]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    },
  ],
};

export default function LandingPagesRoute() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LandingTemplate content={content} />
    </>
  );
}

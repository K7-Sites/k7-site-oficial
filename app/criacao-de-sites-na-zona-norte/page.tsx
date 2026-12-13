import type { Metadata } from "next";
import { LandingTemplate } from "@/components/k7-landing/landing-template";
import "@/components/k7-landing/landing-template.css";
import { zonaNorteContent, zonaNorteFaq } from "./content";

const canonical = "https://www.k7sites.com.br/criacao-de-sites-na-zona-norte";
const home = "https://www.k7sites.com.br/";

export const metadata: Metadata = {
  title: "Criação de Sites na Zona Norte de SP | K7 Sites",
  description:
    "Criação de sites na Zona Norte de São Paulo: sites profissionais, landing pages, SEO e design responsivo para empresas. Solicite uma proposta à K7 Sites.",
  keywords: [
    "criação de sites na Zona Norte",
    "criação de sites Zona Norte SP",
    "site profissional Zona Norte de São Paulo",
    "desenvolvimento de sites Zona Norte",
    "landing page Zona Norte SP",
    "sites para empresas na Zona Norte",
  ],
  alternates: {
    canonical,
    languages: { "pt-BR": canonical },
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Criação de Sites na Zona Norte de São Paulo | K7 Sites",
    description:
      "Sites e landing pages profissionais para negócios da Zona Norte de SP, com SEO técnico, design responsivo e contato pelo WhatsApp.",
    url: canonical,
    siteName: "K7 Sites",
    type: "website",
    locale: "pt_BR",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "K7 Sites — criação de sites profissionais na Zona Norte de São Paulo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Criação de Sites na Zona Norte de SP | K7 Sites",
    description:
      "Sites profissionais e landing pages para empresas da Zona Norte de São Paulo.",
    images: ["/og.jpg"],
  },
};

const faq = zonaNorteFaq.map(([question, answer]) => ({ question, answer }));

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: "Criação de Sites na Zona Norte de São Paulo",
      description:
        "Desenvolvimento de sites profissionais e landing pages para empresas da Zona Norte de São Paulo pela K7 Sites.",
      inLanguage: "pt-BR",
      isPartOf: { "@type": "WebSite", name: "K7 Sites", url: home },
      about: { "@id": `${canonical}#service` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "K7 Sites", item: home },
        {
          "@type": "ListItem",
          position: 2,
          name: "Criação de sites na Zona Norte",
          item: canonical,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${canonical}#service`,
      name: "Criação de Sites na Zona Norte de São Paulo",
      serviceType: "Criação de sites profissionais e landing pages",
      url: canonical,
      description:
        "Criação de sites institucionais e landing pages com design responsivo, SEO técnico e integração de contato pelo WhatsApp.",
      areaServed: {
        "@type": "AdministrativeArea",
        name: "Zona Norte de São Paulo",
        containedInPlace: { "@type": "City", name: "São Paulo" },
      },
      provider: {
        "@type": "Organization",
        name: "K7 Sites",
        url: home,
        logo: `${home}k7-logo.png`,
        telephone: "+5511992108602",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export default function CriacaoDeSitesZonaNortePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <LandingTemplate content={zonaNorteContent} />
    </>
  );
}

import type { Metadata } from "next";
import { HomeTemplate } from "@/components/k7-home/home-template";
import { homeFaq } from "@/components/k7-home/home-content";
import "@/components/k7-landing/landing-template.css";
import "@/components/k7-home/home.css";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.k7sites.com.br/",
  },
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      serviceType: "Criação de sites profissionais",
      name: "Criação de sites institucionais",
      description: "Criação de sites institucionais personalizados para apresentar empresas, serviços, diferenciais, projetos e canais de contato.",
      provider: { "@type": "Organization", name: "K7 Sites", url: "https://www.k7sites.com.br/" },
      areaServed: "BR",
      url: "https://www.k7sites.com.br/#servicos",
    },
    {
      "@type": "Service",
      serviceType: "Criação de landing page",
      name: "Criação de landing pages profissionais",
      description: "Criação de landing pages personalizadas para apresentar ofertas e facilitar pedidos de orçamento e contatos.",
      provider: { "@type": "Organization", name: "K7 Sites", url: "https://www.k7sites.com.br/" },
      areaServed: "BR",
      url: "https://www.k7sites.com.br/#servicos",
    },
    {
      "@type": "Service",
      serviceType: "Criação de loja virtual",
      name: "Criação de lojas virtuais",
      description: "Criação de lojas virtuais com catálogo de produtos, busca, ofertas em destaque e atendimento integrado ao WhatsApp.",
      provider: { "@type": "Organization", name: "K7 Sites", url: "https://www.k7sites.com.br/" },
      areaServed: "BR",
      url: "https://www.k7sites.com.br/#servicos",
    },
    {
      "@type": "Service",
      serviceType: "Desenvolvimento de sistemas web sob medida",
      name: "Sistemas sob medida",
      description: "Desenvolvimento de sistemas web sob medida, como CRM, agendamentos, painéis de gestão e automações.",
      provider: { "@type": "Organization", name: "K7 Sites", url: "https://www.k7sites.com.br/" },
      areaServed: "BR",
      url: "https://www.k7sites.com.br/#servicos",
    },
    {
      "@type": "FAQPage",
      mainEntity: homeFaq.pt.map(([name, text]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd).replace(/</g, "\\u003c") }}
      />
      <HomeTemplate />
    </>
  );
}

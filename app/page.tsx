import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";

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
      "@type": "FAQPage",
      mainEntity: [
        ["Como solicitar um orçamento para meu site?", "Entre em contato com a K7 Sites para receber uma proposta personalizada de acordo com o tipo de site, as funcionalidades e as necessidades do seu negócio."],
        ["Qual é o prazo para desenvolver o projeto?", "O prazo é definido conforme o escopo, a aprovação da proposta e o envio dos materiais necessários. A estimativa é apresentada antes do início do desenvolvimento."],
        ["Meu site vai funcionar no celular?", "Sim. Desenvolvemos sites responsivos, adaptados para diferentes tamanhos de tela."],
        ["O site é preparado para SEO?", "Sim. Aplicamos boas práticas técnicas para facilitar a indexação e a compreensão do conteúdo pelos buscadores. O posicionamento também depende de conteúdo, concorrência e autoridade do domínio."],
        ["Posso usar a página em campanhas do Google Ads?", "Sim. Landing pages e sites podem receber tráfego de campanhas. Também deixamos a estrutura preparada para mensuração dos principais pontos de conversão quando isso fizer parte do projeto."],
        ["Posso solicitar uma landing page para anúncios?", "Sim. Criamos landing pages pensadas para apresentar ofertas, receber visitantes de campanhas e facilitar a captação de contatos."],
        ["Já tenho um site. Vocês podem modernizá-lo?", "Sim. Podemos avaliar seu site atual e apresentar uma proposta de redesign de acordo com suas necessidades."],
        ["Domínio e hospedagem estão incluídos?", "Esses serviços são definidos no orçamento. Se ainda não tiver domínio ou hospedagem, você recebe orientação para escolher e configurar."],
        ["Posso pedir alterações?", "Sim. A quantidade de rodadas de ajustes é registrada na proposta para que o processo seja organizado e previsível para os dois lados."],
        ["Existe suporte depois da publicação?", "O suporte e as evoluções após a entrega dependem do escopo contratado. Quando necessário, podemos avaliar ajustes e melhorias em uma nova etapa."],
        ["Como faço para solicitar um orçamento?", "Basta preencher o formulário com seu nome, WhatsApp e o serviço desejado. Nossa equipe entrará em contato para entender melhor seu projeto."],
      ].map(([name, text]) => ({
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
      <HomePage />
    </>
  );
}

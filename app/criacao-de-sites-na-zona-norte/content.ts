// Conteúdo da página de criação de sites na Zona Norte no layout de landing page
// (components/k7-landing). O FAQ exibido e o FAQPage do JSON-LD usam a mesma fonte.

import { dict as baseDict, type Dict } from "@/components/k7-landing/i18n";
import type { FaqItem, LandingContent } from "@/components/k7-landing/landing-template";

const neighborhoods = ["Santana", "Tucuruvi", "Jaçanã", "Tremembé", "Mandaqui", "Casa Verde", "Vila Maria", "Vila Guilherme", "Vila Medeiros", "Cachoeirinha", "Freguesia do Ó", "Limão", "Brasilândia", "Pirituba", "Jaraguá", "Perus"];

export const zonaNorteFaq: FaqItem[] = [
  ["Quanto custa criar um site na Zona Norte de São Paulo?", "O investimento depende do tipo de página, da quantidade de conteúdo, das funcionalidades e das integrações necessárias. A K7 Sites apresenta uma proposta personalizada após entender o seu projeto."],
  ["A K7 Sites atende empresas de Santana, Tucuruvi e Jaçanã?", "Sim. Atendemos online empresas e profissionais de Santana, Tucuruvi, Jaçanã e de outros bairros da Zona Norte de São Paulo, além de clientes de outras regiões do Brasil."],
  ["Meu site vai aparecer no Google?", "O projeto é desenvolvido com boas práticas de SEO técnico, como estrutura semântica, títulos e conteúdo relevante, para facilitar a indexação. A posição nos resultados depende também da concorrência, da autoridade do domínio e da evolução do conteúdo; não há garantia de primeira posição."],
  ["Qual é a diferença entre site institucional e landing page?", "O site institucional apresenta a empresa, seus serviços e diferentes informações em uma estrutura mais ampla. A landing page concentra o conteúdo em uma oferta ou objetivo específico, como solicitar um orçamento."],
  ["Preciso comparecer presencialmente para contratar?", "Não. O atendimento da K7 Sites é 100% online. O briefing, a apresentação da proposta, o acompanhamento e as aprovações podem ser feitos a distância."],
  ["O site pode ter botão de WhatsApp e formulário de contato?", "Sim. Podemos incluir botões de WhatsApp, formulários e chamadas para ação de acordo com as necessidades e o escopo aprovado para o projeto."],
  ["Em quanto tempo o site fica pronto?", "O prazo é definido na proposta conforme o escopo, a aprovação do layout e o envio dos materiais necessários. Projetos mais simples podem ter entrega ágil, mas o prazo não é igual para todos os trabalhos."],
  ["Vocês também gerenciam campanhas de Google Ads?", "A K7 Sites desenvolve sites e landing pages que podem receber visitantes de anúncios, mas não realiza a gestão das campanhas de mídia paga."],
];

const zonaNorteFaqEn: FaqItem[] = [
  ["How much does a website cost in North São Paulo?", "The investment depends on the type of page, the amount of content, the features and the integrations needed. K7 Sites presents a personalized proposal after understanding your project."],
  ["Does K7 Sites serve businesses in Santana, Tucuruvi and Jaçanã?", "Yes. We serve companies and professionals online in Santana, Tucuruvi, Jaçanã and other North São Paulo neighborhoods, as well as clients from other regions of Brazil."],
  ["Will my website show up on Google?", "The project follows technical SEO best practices, such as semantic structure, titles and relevant content, to make indexing easier. Ranking also depends on competition, domain authority and how the content evolves; first position is not guaranteed."],
  ["What is the difference between a business website and a landing page?", "A business website presents the company, its services and different information in a broader structure. A landing page focuses the content on one offer or goal, such as requesting a quote."],
  ["Do I need to meet in person to hire?", "No. K7 Sites works 100% online. The briefing, proposal, follow-up and approvals can all be done remotely."],
  ["Can the website have a WhatsApp button and a contact form?", "Yes. We can include WhatsApp buttons, forms and calls to action according to your needs and the approved scope."],
  ["How long until the website is ready?", "The deadline is set in the proposal according to the scope, layout approval and receipt of the necessary materials. Simpler projects can be delivered quickly, but the deadline is not the same for every project."],
  ["Do you also manage Google Ads campaigns?", "K7 Sites builds websites and landing pages that can receive visitors from ads, but does not manage paid media campaigns."],
];

function build(lang: "pt" | "en"): Dict {
  const d: Dict = structuredClone(baseDict[lang]);
  d.strip = neighborhoods;
  d.plans.cards = d.plans.cards.map((card, index) => ({ ...card, badge: index === 1 ? (lang === "pt" ? "Mais procurado na região" : "Most requested in the area") : "" }));
  if (lang === "pt") {
    d.stripAria = "Bairros atendidos na Zona Norte";
    d.hero.srNiches = "Sites para empresas de " + neighborhoods.join(", ");
    d.hero.eyebrow = "Sites para empresas em";
    d.hero.niches = neighborhoods;
    d.hero.l1 = "Criação de sites";
    d.hero.l2 = "na Zona Norte";
    d.hero.l3 = "de São Paulo";
    d.hero.text = "Sites institucionais e landing pages sob medida para empresas de Santana, Tucuruvi, Jaçanã e de toda a Zona Norte, com design responsivo, boas práticas de SEO e contato direto pelo WhatsApp. Atendimento 100% online.";
    d.anatomy.search = "criação de sites zona norte sp";
    d.faq.text = "As perguntas que mais aparecem antes de criar um site para empresas da Zona Norte. Não encontrou a sua?";
    d.form.title = "Vamos criar o site da sua empresa";
    d.form.muted = "na Zona Norte de SP?";
    d.form.items = ["Sites a partir de R$ 699 e landing pages a partir de R$ 399", ...d.form.items.slice(1)];
    d.whats.message = "Olá! Sou {name} e vim pela página de criação de sites na Zona Norte da K7 Sites. Gostaria de um orçamento.";
    d.footer.tagline = "Sites e landing pages para empresas da Zona Norte de São Paulo e de todo o Brasil, com atendimento 100% online.";
  } else {
    d.stripAria = "Neighborhoods served in North São Paulo";
    d.hero.srNiches = "Websites for businesses in " + neighborhoods.join(", ");
    d.hero.eyebrow = "Websites for businesses in";
    d.hero.niches = neighborhoods;
    d.hero.l1 = "Website design";
    d.hero.l2 = "in North";
    d.hero.l3 = "São Paulo";
    d.hero.text = "Custom business websites and landing pages for companies in Santana, Tucuruvi, Jaçanã and all of North São Paulo, with responsive design, SEO best practices and direct WhatsApp contact. 100% online service.";
    d.anatomy.search = "website design north são paulo";
    d.faq.text = "The most common questions before creating a website for a North São Paulo business. Didn't find yours?";
    d.form.title = "Shall we build your company's website";
    d.form.muted = "in North São Paulo?";
    d.form.items = ["Websites from R$ 699 and landing pages from R$ 399", ...d.form.items.slice(1)];
    d.whats.message = "Hi! I'm {name} and I came from the K7 Sites page about websites in North São Paulo. I'd like a quote.";
    d.footer.tagline = "Websites and landing pages for businesses in North São Paulo and across Brazil, with 100% online service.";
  }
  return d;
}

export const zonaNorteContent: LandingContent = {
  pagePath: "/criacao-de-sites-na-zona-norte",
  dict: { pt: build("pt"), en: build("en") },
  faq: { pt: zonaNorteFaq, en: zonaNorteFaqEn },
  whatsappText: {
    pt: "Olá! Vim pela página de criação de sites na Zona Norte da K7 Sites e gostaria de solicitar um orçamento.",
    en: "Hi! I came from the K7 Sites page about websites in North São Paulo and I'd like a quote.",
  },
  leadContext: { slug: "criacao-de-sites-na-zona-norte", product: "Site", niche: "empresas da Zona Norte de SP" },
};

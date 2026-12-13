// Conteúdo da homepage no layout v3 (mesmo design system das landing pages e
// páginas de nicho). Português é o padrão renderizado no servidor; o inglês é
// aplicado no navegador pelo seletor de idioma. O SEO continua em pt-BR.

import { dict as baseDict, type Dict, type Lang } from "@/components/k7-landing/i18n";
import type { FaqItem } from "@/components/k7-landing/landing-template";
import { faqs } from "@/lib/faqs";
import { nicheEn } from "@/lib/niche-landing";
import { nicheHero } from "@/lib/niche-copy";
import { niches, pages } from "@/lib/niche-pages";

export type HomeService = {
  id: "landing" | "site" | "store" | "system";
  name: string;
  tag: string;
  description: string;
  items: string[];
  price: string;
  image: string;
  imageAlt: string;
  href?: string;
  badge?: string;
};

export type HomeNiche = { key: string; title: string; text: string; image: string; href: string; landingHref: string };

type HomeExtra = {
  nav: { services: string; niches: string; portfolio: string; method: string; about: string; faq: string };
  services: {
    pill: string; title: string; muted: string; text: string; more: string; extrasTitle: string; extras: string[];
    cards: HomeService[];
  };
  niches: {
    pill: string; title: string; muted: string; text: string; site: string; landing: string;
    localTitle: string; localText: string; localCta: string; otherTitle: string; otherText: string;
    items: HomeNiche[];
  };
  proof: { pill: string; title: string; muted: string; text: string };
};

export type HomeDict = Dict & { home: HomeExtra };

const serviceImages = {
  landing: "/servicos/landing-pages.webp",
  site: "/servicos/sites-institucionais.webp",
  store: "/projetos-k7/loja-informatica.webp",
  system: "/servicos/sistemas-sob-medida.webp",
};

/** Um card por nicho: link principal para o site e secundário para a landing page do nicho. */
function nicheItems(lang: Lang): HomeNiche[] {
  return Object.keys(niches).map(key => {
    const site = pages.find(([, nicheKey, kind]) => nicheKey === key && kind === "site")![0];
    const landing = pages.find(([, nicheKey, kind]) => nicheKey === key && kind === "landing")![0];
    const hero = nicheHero[key];
    const name = lang === "en" ? nicheEn[key].name : niches[key].name;
    const audience = lang === "en" ? nicheEn[key].audience : niches[key].audience;
    return {
      key,
      title: (lang === "en" ? "Websites for " : "Sites para ") + name,
      text: (lang === "en" ? "For " : "Para ") + audience + ".",
      image: hero.image ?? hero.screenshot ?? niches[key].image,
      href: "/" + site,
      landingHref: "/" + landing,
    };
  });
}

const sitePages = pages.filter(([, , kind]) => kind === "site");

function buildPt(): HomeDict {
  const d = structuredClone(baseDict.pt) as Dict;
  d.homeAria = "K7 Sites — voltar ao topo";
  d.navAria = "Navegação principal";
  d.hero = {
    srNiches: "Criação de sites para advogados, dentistas, psicólogos, barbearias, eletricistas e muitos outros negócios",
    eyebrow: "Sites para",
    niches: ["advogados", "dentistas", "psicólogos", "barbearias", "eletricistas", "clínicas de estética", "empresas de higienização", "prestadores de serviço"],
    l1: "Criação de sites",
    l2: "que fazem seu negócio",
    l3: "ser encontrado e escolhido",
    text: "Landing pages, sites institucionais, lojas virtuais e sistemas sob medida para empresas e profissionais de todo o Brasil. Projeto exclusivo, rápido no celular e preparado para o Google, com atendimento direto de quem desenvolve.",
    secondary: "Ver projetos",
  };
  d.numbers = { ...d.numbers, title: "Números de quem", muted: "entrega todos os dias" };
  d.reviews = { ...d.reviews, title: "Quem contratou,", muted: "recomenda" };
  d.method = {
    pill: "Metodologia e prazo",
    title: "Do primeiro contato ao site no ar",
    muted: "em 5 etapas claras",
    text: "Você sabe o que acontece em cada etapa e quando. Landing pages podem ficar prontas em até 48 horas e sites e sistemas têm o prazo definido no orçamento, conforme o escopo.",
    pillars: [
      ["Diagnóstico", "Entendemos o seu negócio, o público, a oferta e os concorrentes antes de desenhar qualquer tela."],
      ["Estratégia e conteúdo", "Organizamos as páginas e a mensagem para responder às dúvidas do cliente e levá-lo até o contato."],
      ["Design exclusivo", "Identidade visual da sua marca, hierarquia clara e acabamento profissional, sem cara de modelo pronto."],
      ["Desenvolvimento e SEO", "Código leve, imagens otimizadas e estrutura técnica para o Google entender e apresentar o seu site."],
      ["Publicação e suporte", "Testamos em celular, tablet e computador, publicamos e seguimos disponíveis para ajustes e manutenção."],
    ],
  };
  d.about = {
    ...d.about,
    p1: "Crio sites, landing pages e sistemas que unem estratégia, design e código para empresas e profissionais serem levados a sério na internet e organizarem o atendimento.",
  };
  d.faq = { ...d.faq, text: "As dúvidas que mais aparecem antes de começar um site, uma landing page ou um sistema. Não encontrou a sua?" };
  d.form = {
    ...d.form,
    title: "Vamos tirar o seu projeto",
    muted: "do papel?",
    items: ["Landing pages a partir de R$ 399 e sites a partir de R$ 699", "Atendimento 100% online para todo o Brasil", "Contato direto com quem desenvolve"],
  };
  d.footer = {
    ...d.footer,
    tagline: "Criação de sites, landing pages, lojas virtuais e sistemas sob medida. Atendimento 100% online para todo o Brasil.",
    navLinks: [["Serviços", "#servicos"], ["Nichos atendidos", "#nichos"], ["Projetos", "#portfolio"], ["Metodologia", "#processo"], ["Sobre", "#sobre"], ["Perguntas frequentes", "#faq"]],
    serviceLinks: [
      ["Criação de landing pages", "/criacao-de-landing-pages"],
      ...sitePages.map(([slug, key]): [string, string] => ["Sites para " + niches[key].name, "/" + slug]),
      ["Sites na Zona Norte de SP", "/criacao-de-sites-na-zona-norte"],
    ],
  };
  return {
    ...d,
    home: {
      nav: { services: "Serviços", niches: "Nichos", portfolio: "Projetos", method: "Metodologia", about: "Sobre", faq: "Dúvidas" },
      proof: { pill: "Avaliações", title: "Quem contratou,", muted: "recomenda", text: "Avaliações reais de clientes no perfil da K7 Sites no Google." },
      services: {
        pill: "Serviços",
        title: "Tudo o que sua empresa precisa",
        muted: "para vender na internet",
        text: "Da primeira página ao sistema que organiza a operação. Cada proposta é montada conforme o escopo real e explicada antes de começar.",
        more: "Conhecer o serviço",
        extrasTitle: "Também cuidamos de",
        extras: ["SEO e posicionamento no Google", "Hospedagem com SSL e backups", "Manutenção mensal", "Sites one page"],
        cards: [
          { id: "landing", name: "Landing page", tag: "Anúncios e campanhas", description: "Uma página com um único objetivo: transformar o visitante em pedido de orçamento. Ideal para quem investe em Google Ads e Meta Ads.", items: ["Estrutura focada em conversão", "Formulário e WhatsApp integrados", "Pode ficar pronta em até 48h"], price: "A partir de R$ 399", image: serviceImages.landing, imageAlt: "Pessoa navegando em uma landing page no notebook", href: "/criacao-de-landing-pages" },
          { id: "site", name: "Site institucional", tag: "Presença e autoridade", description: "Seu negócio completo na internet: quem você é, o que faz e por que escolher você, com páginas pensadas para o Google.", items: ["Páginas de serviços, sobre e contato", "Estrutura de SEO", "Pronto para crescer com novas páginas"], price: "A partir de R$ 699", image: serviceImages.site, imageAlt: "Site institucional aberto em um notebook sobre a mesa de trabalho" },
          { id: "store", name: "Loja virtual", tag: "Vendas on-line", description: "Catálogo de produtos organizado, com busca, ofertas em destaque e um caminho simples até a compra ou o atendimento.", items: ["Catálogo e busca de produtos", "Banners de oferta e categorias", "Atendimento integrado ao WhatsApp"], price: "Orçamento após avaliação", image: serviceImages.store, imageAlt: "Site de vendas de uma loja de informática desenvolvido pela K7 Sites" },
          { id: "system", name: "Sistemas sob medida", tag: "Gestão e automação", badge: "Diferencial K7", description: "Pare de controlar o negócio em planilhas e mensagens soltas. Sistemas web do jeito que a sua operação funciona.", items: ["CRM, agendamentos e painéis", "Login, permissões e acesso de qualquer lugar", "Integração com o seu site"], price: "Orçamento após avaliação", image: serviceImages.system, imageAlt: "Notebook exibindo um painel de sistema com gráficos" },
        ],
      },
      niches: {
        pill: "Nichos atendidos",
        title: "Um site pensado",
        muted: "para o seu segmento",
        text: "Cada área tem um público, regras e dúvidas próprias. Veja como planejamos sites e landing pages para o seu tipo de negócio.",
        site: "Ver página",
        landing: "Landing page",
        localTitle: "Sites na Zona Norte de SP",
        localText: "Para empresas de Santana, Tucuruvi, Jaçanã e de toda a Zona Norte de São Paulo.",
        localCta: "Ver página",
        otherTitle: "Seu segmento não está aqui?",
        otherText: "Já atendemos mais de 40 nichos. Conte sobre o seu negócio e indicamos o melhor formato.",
        items: nicheItems("pt"),
      },
    },
  };
}

function buildEn(): HomeDict {
  const d = structuredClone(baseDict.en) as Dict;
  d.navAria = "Main navigation";
  d.hero = {
    srNiches: "Websites for lawyers, dentists, psychologists, barbershops, electricians and many other businesses",
    eyebrow: "Websites for",
    niches: ["lawyers", "dentists", "psychologists", "barbershops", "electricians", "aesthetic clinics", "cleaning companies", "service providers"],
    l1: "Website design",
    l2: "that gets your business",
    l3: "found and chosen",
    text: "Landing pages, business websites, online stores and custom systems for companies and professionals across Brazil. A unique project, fast on mobile and ready for Google, with direct contact with the developer.",
    secondary: "See projects",
  };
  d.numbers = { ...d.numbers, title: "The numbers behind", muted: "every delivery" };
  d.reviews = { ...d.reviews, title: "Clients who hired us", muted: "recommend us" };
  d.method = {
    pill: "Method and timeline",
    title: "From first contact to a live website",
    muted: "in 5 clear steps",
    text: "You know what happens at each step and when. Landing pages can be ready in up to 48 hours, while websites and systems have their timeline set in the quote, according to scope.",
    pillars: [
      ["Discovery", "We understand your business, audience, offer and competitors before designing any screen."],
      ["Strategy and content", "We organize pages and messaging to answer the client's questions and lead them to contact you."],
      ["Unique design", "Your brand's visual identity, clear hierarchy and a professional finish, with no template look."],
      ["Development and SEO", "Lightweight code, optimized images and a technical structure so Google understands and shows your site."],
      ["Launch and support", "We test on phone, tablet and desktop, publish and stay available for adjustments and maintenance."],
    ],
  };
  d.about = {
    ...d.about,
    p1: "I build websites, landing pages and systems that combine strategy, design and code so companies and professionals are taken seriously online and keep their customer service organized.",
  };
  d.faq = { ...d.faq, text: "The questions we hear most before starting a website, a landing page or a system. Didn't find yours?" };
  d.form = {
    ...d.form,
    title: "Shall we bring your project",
    muted: "to life?",
    items: ["Landing pages from R$ 399 and websites from R$ 699", "100% online service across Brazil", "Direct contact with the developer"],
  };
  d.footer = {
    ...d.footer,
    tagline: "Websites, landing pages, online stores and custom systems. 100% online service across Brazil.",
    navLinks: [["Services", "#servicos"], ["Industries", "#nichos"], ["Projects", "#portfolio"], ["Method", "#processo"], ["About", "#sobre"], ["FAQ", "#faq"]],
    serviceLinks: [
      ["Landing page design", "/criacao-de-landing-pages"],
      ...sitePages.map(([slug, key]): [string, string] => ["Websites for " + nicheEn[key].name, "/" + slug]),
      ["Websites in North São Paulo", "/criacao-de-sites-na-zona-norte"],
    ],
  };
  return {
    ...d,
    home: {
      nav: { services: "Services", niches: "Industries", portfolio: "Projects", method: "Method", about: "About", faq: "FAQ" },
      proof: { pill: "Reviews", title: "Clients who hired us", muted: "recommend us", text: "Real client reviews on the K7 Sites Google profile." },
      services: {
        pill: "Services",
        title: "Everything your business needs",
        muted: "to sell online",
        text: "From the first page to the system that runs your operation. Every proposal is built on the real scope and explained before we start.",
        more: "Learn more",
        extrasTitle: "We also handle",
        extras: ["SEO and Google ranking", "Hosting with SSL and backups", "Monthly maintenance", "One-page websites"],
        cards: [
          { id: "landing", name: "Landing page", tag: "Ads and campaigns", description: "One page with a single goal: turning visitors into quote requests. Ideal if you invest in Google Ads and Meta Ads.", items: ["Conversion-focused structure", "Form and WhatsApp built in", "Can be ready in up to 48h"], price: "From R$ 399", image: serviceImages.landing, imageAlt: "Person browsing a landing page on a laptop", href: "/criacao-de-landing-pages" },
          { id: "site", name: "Business website", tag: "Presence and authority", description: "Your whole business online: who you are, what you do and why choose you, with pages planned for Google.", items: ["Services, about and contact pages", "SEO structure", "Ready to grow with new pages"], price: "From R$ 699", image: serviceImages.site, imageAlt: "Business website open on a laptop on a desk" },
          { id: "store", name: "Online store", tag: "Online sales", description: "An organized product catalog, with search, featured offers and a simple path to purchase or customer service.", items: ["Product catalog and search", "Offer banners and categories", "WhatsApp customer service built in"], price: "Quote after assessment", image: serviceImages.store, imageAlt: "Sales website for a computer store built by K7 Sites" },
          { id: "system", name: "Custom systems", tag: "Management and automation", badge: "K7 edge", description: "Stop running your business on spreadsheets and scattered messages. Web systems built the way your operation works.", items: ["CRM, scheduling and dashboards", "Login, permissions and access from anywhere", "Integration with your website"], price: "Quote after assessment", image: serviceImages.system, imageAlt: "Laptop showing a system dashboard with charts" },
        ],
      },
      niches: {
        pill: "Industries",
        title: "A website designed",
        muted: "for your industry",
        text: "Every field has its own audience, rules and questions. See how we plan websites and landing pages for your type of business.",
        site: "View page",
        landing: "Landing page",
        localTitle: "Websites in North São Paulo",
        localText: "For businesses in Santana, Tucuruvi, Jaçanã and all of São Paulo's North Zone.",
        localCta: "View page",
        otherTitle: "Don't see your industry?",
        otherText: "We have served more than 40 industries. Tell us about your business and we'll suggest the best format.",
        items: nicheItems("en"),
      },
    },
  };
}

export const homeDict: Record<Lang, HomeDict> = { pt: buildPt(), en: buildEn() };

/** FAQ da home: a mesma fonte alimenta o FAQ visível e o FAQPage do JSON-LD. */
export const homeFaq: Record<Lang, readonly FaqItem[]> = {
  pt: [
    ["Quanto custa criar um site?", "Landing pages começam em R$ 399 e sites institucionais em R$ 699. Lojas virtuais e sistemas sob medida têm o valor definido após entender o escopo. Todo orçamento é explicado antes de começar."],
    ["Em quanto tempo meu site fica pronto?", "O prazo é definido conforme o escopo e começa após a aprovação, o pagamento inicial e o envio de todos os materiais. Landing pages podem ficar prontas em até 48 horas, e o projeto pode ser entregue antes do prazo previsto."],
    ["Qual a diferença entre landing page e site institucional?", "A landing page concentra a comunicação em um objetivo, como pedir orçamento, e é ideal para anúncios. O site institucional reúne várias páginas sobre a empresa, os serviços e os canais de contato."],
    ["O site funciona bem no celular?", "Sim. O layout é planejado para celular, tablet e computador, com atenção especial à leitura, aos botões e aos formulários."],
    ["O site é preparado para aparecer no Google?", "Sim. Aplicamos boas práticas técnicas de SEO para facilitar a indexação e a compreensão do conteúdo pelos buscadores. O posicionamento também depende de conteúdo, concorrência e autoridade do domínio."],
    ...[3, 4, 5, 6, 7].map(index => baseFaqPt(index)),
  ],
  en: [
    ["How much does a website cost?", "Landing pages start at R$ 399 and business websites at R$ 699. Online stores and custom systems are priced after we understand the scope. Every quote is explained before we start."],
    ["How long until my website is ready?", "The timeline is set according to scope and starts after approval, the initial payment and receipt of all materials. Landing pages can be ready in up to 48 hours, and the project may be delivered before the expected date."],
    ["What's the difference between a landing page and a business website?", "A landing page focuses on one goal, such as requesting a quote, and is ideal for ads. A business website brings together several pages about the company, its services and contact channels."],
    ["Does the website work well on mobile?", "Yes. The layout is planned for phone, tablet and desktop, with special attention to reading, buttons and forms."],
    ["Is the website ready to show up on Google?", "Yes. We apply technical SEO best practices to make indexing and content understanding easier for search engines. Ranking also depends on content, competition and domain authority."],
    ["Are domain and hosting included?", "K7 can handle hosting for you, with SSL, backups and monitoring, without you having to touch a technical panel. Conditions are set in the quote. If you prefer your own hosting, you get guidance to set it up."],
    ["Do you build systems besides websites?", "Yes. We build custom web systems such as CRMs, management dashboards, scheduling and automations. Scope and investment are defined after understanding how your operation works."],
    ["What happens after the project goes live?", "You can hire monthly maintenance: updates, adjustments and fixes made by people who know the project. What the contract covers is recorded before starting."],
    ["Can I ask for changes?", "Yes. The number of revision rounds is recorded in the proposal so the process stays organized and predictable for both sides."],
    ["How is payment made?", "The standard condition is 50% before the project starts and 50% on completion, before final publication or release of the final access."],
  ],
};

function baseFaqPt(index: number): FaqItem {
  const [question, answer] = faqs[index];
  return [question, answer];
}

// Monta o conteúdo do layout de landing page (components/k7-landing) para cada
// página de nicho (/site-para-... e /landing-pages-...), em português e inglês.
// O SEO (metadata e JSON-LD) continua em pt-BR e usa as mesmas perguntas do FAQ visível.

import { dict as baseDict, type Dict, type Lang } from "@/components/k7-landing/i18n";
import type { FaqItem, LandingContent } from "@/components/k7-landing/landing-template";
import { faqs } from "@/lib/faqs";
import { niches, type Niche } from "@/lib/niche-pages";

type Kind = "site" | "landing";
type NicheText = { name: string; singular: string; audience: string; services: string[]; benefit: string; faqQuestion: string; faq: string };

/** Versões em inglês dos dados de cada nicho (os textos em português vêm de lib/niche-pages). */
const nicheEn: Record<string, NicheText> = {
  advogados: { name: "lawyers", singular: "law", audience: "law firms and legal professionals", services: ["Family Law", "Labor Law", "Corporate Law", "Legal services"], benefit: "authority, clarity and an ethical presentation of your practice", faqQuestion: "Are there specific rules for law firm websites?", faq: "Content must follow the Brazilian Bar Association (OAB) advertising rules, with no promises of results or improper client solicitation." },
  dentistas: { name: "dentists", singular: "dentistry", audience: "dental offices and clinics", services: ["General dentistry", "Orthodontics", "Dental implants", "Cosmetic dentistry"], benefit: "clinical credibility and easy appointment booking", faqQuestion: "Are there specific rules for dental websites?", faq: "Content must follow the dental council (CFO/CRO) rules, including advertising and the use of patient images." },
  "higienizacao-estofados": { name: "upholstery cleaning", singular: "upholstery cleaning", audience: "professional cleaning and sanitization companies", services: ["Sofas", "Mattresses", "Armchairs", "Car seats"], benefit: "quote requests and a clear presentation of local services", faqQuestion: "What can an upholstery cleaning page highlight?", faq: "We can highlight service areas and fabric types, without promising to remove every stain." },
  psicologos: { name: "psychologists", singular: "psychology", audience: "psychologists and psychology practices", services: ["Individual therapy", "Online sessions", "In-person therapy", "First guidance"], benefit: "warmth, trust and professional communication", faqQuestion: "Are there specific rules for psychology websites?", faq: "Content must follow the psychology council (CFP/CRP) guidelines and must not promise therapeutic results." },
  barbearias: { name: "barbershops", singular: "barbershop", audience: "barbershops and men's grooming professionals", services: ["Men's haircut", "Beard", "Combos", "Booking"], benefit: "easier booking and a better look at your space", faqQuestion: "Can the page show services, prices and booking?", faq: "Yes. Services, reference prices and booking can be highlighted, according to how the barbershop operates." },
  eletricistas: { name: "electricians", singular: "electrical services", audience: "electricians and electrical installation companies", services: ["Electrical installations", "Maintenance", "Electrical panels", "Technical visits"], benefit: "trust, local presence and fast contact", faqQuestion: "What can an electrician's page highlight?", faq: "Content can highlight proven qualifications and safety care, without claiming certifications that don't exist." },
  "harmonizacao-facial": { name: "facial aesthetics", singular: "facial aesthetics", audience: "clinics and licensed facial aesthetics professionals", services: ["Individual assessment", "Facial procedures", "Pre-procedure guidance", "Booking"], benefit: "a professional presentation and contact for assessment", faqQuestion: "Are there specific rules for facial aesthetics websites?", faq: "Advertising must follow the applicable professional council rules and must not promise results." },
};

/** Pergunta específica do nicho, em português (a resposta vem de niche.faq). */
const nicheFaqQuestionPt: Record<string, string> = {
  advogados: "Existem regras específicas para site de advocacia?",
  dentistas: "Existem regras específicas para site de odontologia?",
  "higienizacao-estofados": "O que a página de higienização pode destacar?",
  psicologos: "Existem regras específicas para site de psicologia?",
  barbearias: "A página pode mostrar serviços, preços e agendamento?",
  eletricistas: "O que a página de eletricista pode destacar?",
  "harmonizacao-facial": "Existem regras específicas para site de harmonização facial?",
};

/** Projetos reais do portfólio que combinam com cada nicho (aparecem primeiro). */
const featuredByNiche: Record<string, string[]> = {
  advogados: ["advocacia"],
  dentistas: ["odontologia", "smilo"],
  "higienizacao-estofados": ["higienizacao"],
  barbearias: ["barbearia"],
  eletricistas: ["eletricista"],
};

const faqsEn: FaqItem[] = [
  ["How long until my website is ready?", "The deadline is set according to the scope and starts after approval, the initial payment and receipt of all materials. The project can be ready before the expected date."],
  ["Does the page work well on mobile?", "Yes. The layout is planned for desktop, tablet and mobile, with special attention to reading, buttons and forms."],
  ["Do I need to send the texts and images?", "You can send the materials you have. K7 organizes the content and tells you what is missing. Specific productions can be included in the quote."],
  ["Are domain and hosting included?", "K7 can handle hosting for you, with SSL, backups and monitoring, without you having to touch a technical panel. Conditions are set in the quote. If you prefer your own hosting, you get guidance to set it up."],
  ["Do you build systems besides websites?", "Yes. We build custom web systems such as CRMs, management dashboards, scheduling and automations. Scope and investment are defined after understanding how your operation works."],
  ["What happens after the project goes live?", "You can hire monthly maintenance: updates, adjustments and fixes made by people who know the project. What the contract covers is recorded before starting."],
  ["Can I ask for changes?", "Yes. The number of revision rounds is recorded in the proposal so the process stays organized and predictable for both sides."],
  ["How is payment made?", "The standard condition is 50% before the project starts and 50% on completion, before final publication or release of the final access."],
  ["Can I edit it after delivery?", "It depends on the chosen technology. In projects with a management panel, you get basic guidance to make simple updates."],
];

/** FAQ em português da página de nicho: o mesmo usado no JSON-LD. */
export function nicheFaqPt(nicheKey: string, niche: Niche): FaqItem[] {
  return [...faqs.map(([question, answer]): FaqItem => [question, answer]), [nicheFaqQuestionPt[nicheKey] ?? `Existe algum cuidado específico para ${niche.singular}?`, niche.faq]];
}

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function buildDict(lang: Lang, kind: Kind, text: NicheText): Dict {
  const d: Dict = structuredClone(baseDict[lang]);
  const site = kind === "site";
  const featuredCard = site ? 1 : 0;
  d.plans.cards = d.plans.cards.map((card, index) => ({ ...card, badge: index === featuredCard ? (lang === "pt" ? "Foco desta página" : "Focus of this page") : "" }));

  if (lang === "pt") {
    d.hero.srNiches = `${site ? "Sites" : "Landing pages"} para ${text.name}: ${text.services.join(", ")}`;
    d.hero.eyebrow = `${site ? "Site" : "Landing page"} para ${text.name} ·`;
    d.hero.niches = text.services;
    d.hero.l1 = site ? "Criação de sites" : "Criação de landing pages";
    d.hero.l2 = `para ${text.name}`;
    d.hero.l3 = site ? "que passam confiança" : "que geram contatos";
    d.hero.text = site
      ? `Sites institucionais profissionais para ${text.audience}, com foco em ${text.benefit}. Responsivos, preparados para o Google e com contato direto pelo WhatsApp. A partir de R$ 699.`
      : `Landing pages para ${text.audience}, com foco em ${text.benefit}. Rápidas no celular, prontas para anúncios e com contato direto pelo WhatsApp. A partir de R$ 399, com entrega em até 48 horas conforme o escopo.`;
    d.anatomy.search = `${site ? "site" : "landing page"} para ${text.name}`;
    d.faq.text = `As perguntas que mais aparecem antes de criar ${site ? "um site" : "uma landing page"} para ${text.name}. Não encontrou a sua?`;
    d.form.title = site ? "Vamos criar o site" : "Vamos criar a landing page";
    d.form.muted = `do seu negócio de ${text.singular}?`;
    d.form.items = [site ? "Sites a partir de R$ 699" : "Landing pages a partir de R$ 399", ...d.form.items.slice(1)];
    d.whats.message = `Olá! Sou {name} e vim pela página de ${site ? "sites" : "landing pages"} para ${text.name} da K7 Sites. Gostaria de um orçamento.`;
    d.footer.tagline = `${capitalize(site ? "sites" : "landing pages")} para ${text.name}, rápidos, bonitos e feitos para gerar contatos. Atendimento 100% online para todo o Brasil.`;
  } else {
    d.hero.srNiches = `${site ? "Websites" : "Landing pages"} for ${text.name}: ${text.services.join(", ")}`;
    d.hero.eyebrow = `${site ? "Website" : "Landing page"} for ${text.name} ·`;
    d.hero.niches = text.services;
    d.hero.l1 = site ? "Website design" : "Landing page design";
    d.hero.l2 = `for ${text.name}`;
    d.hero.l3 = site ? "that builds trust" : "that brings leads";
    d.hero.text = site
      ? `Professional business websites for ${text.audience}, focused on ${text.benefit}. Responsive, ready for Google and with direct WhatsApp contact. Starting at R$ 699.`
      : `Landing pages for ${text.audience}, focused on ${text.benefit}. Fast on mobile, ready for ads and with direct WhatsApp contact. Starting at R$ 399, delivered in up to 48 hours depending on scope.`;
    d.anatomy.search = `${site ? "website" : "landing page"} for ${text.name}`;
    d.faq.text = `The most common questions before creating a ${site ? "website" : "landing page"} for ${text.name}. Didn't find yours?`;
    d.form.title = site ? "Shall we build the website" : "Shall we build the landing page";
    d.form.muted = `for your ${text.singular} business?`;
    d.form.items = [site ? "Websites starting at R$ 699" : "Landing pages starting at R$ 399", ...d.form.items.slice(1)];
    d.whats.message = `Hi! I'm {name} and I came from the K7 Sites page about ${site ? "websites" : "landing pages"} for ${text.name}. I'd like a quote.`;
    d.footer.tagline = `${site ? "Websites" : "Landing pages"} for ${text.name}: fast, beautiful and built to generate leads. 100% online service across Brazil.`;
  }
  return d;
}

export function buildNicheLanding(slug: string, nicheKey: string, kind: Kind): LandingContent {
  const niche = niches[nicheKey];
  const en = nicheEn[nicheKey];
  const pt: NicheText = { name: niche.name, singular: niche.singular, audience: niche.audience, services: niche.services, benefit: niche.benefit, faqQuestion: "", faq: niche.faq };
  const site = kind === "site";
  return {
    pagePath: "/" + slug,
    dict: { pt: buildDict("pt", kind, pt), en: buildDict("en", kind, en) },
    faq: { pt: nicheFaqPt(nicheKey, niche), en: [...faqsEn, [en.faqQuestion, en.faq]] },
    whatsappText: {
      pt: `Olá! Vim pela página de ${site ? "sites" : "landing pages"} para ${niche.name} da K7 Sites e gostaria de solicitar um orçamento.`,
      en: `Hi! I came from the K7 Sites page about ${site ? "websites" : "landing pages"} for ${en.name} and I'd like a quote.`,
    },
    leadContext: { slug, product: site ? "Site" : "Landing page", niche: niche.name },
    featuredProjects: featuredByNiche[nicheKey] ?? [],
  };
}

// Copy específico de cada nicho para as páginas /site-para-* e /landing-pages-*.
// Usado por lib/niche-landing.ts por cima dos textos base do layout (components/k7-landing/i18n.ts).
// Sem promessas de resultado e respeitando as regras de publicidade de cada conselho profissional.

type Pair = [string, string];

export type NicheCopy = {
  /** Terceira linha do título da hero (em cinza). */
  l3: string;
  /** Texto alternativo do mockup da seção de apresentação (abaixo da hero). */
  mockupAlt: string;
  /** Seção de apresentação abaixo da hero: título, complemento em cinza e parágrafo. */
  introTitle: string;
  introMuted: string;
  introText: string;
  portfolio: string;
  strip: string[];
  plans: string;
  method: string;
  /** Cinco seções do exemplo de estrutura: [seção, objetivo]. */
  anatomyRows: Pair[];
  /** Três cartões abaixo do exemplo de estrutura: [título, texto]. */
  anatomyCards: Pair[];
  faq: string;
  form: string;
  about: string;
  tagline: string;
};

export type NicheHero = {
  /** Mockup pronto (imagem completa com dispositivos). */
  image?: string;
  /** Print de projeto real exibido dentro de uma moldura de notebook feita em CSS. */
  screenshot?: string;
};

export const nicheHero: Record<string, NicheHero> = {
  advogados: { screenshot: "/projetos-k7/advocacia.png" },
  dentistas: { image: "/niche-premium/dentista/landing-pages-dentistas-hero.webp" },
  "higienizacao-estofados": { image: "/niche-premium/higienizacao/site-landing-pages-profissional-higienizacao-de-estofados.webp" },
  psicologos: { image: "/niche-premium/psicologia/sites-para-psicologos-hero.webp" },
  barbearias: { screenshot: "/projetos-k7/barbearia.png" },
  eletricistas: { image: "/niche-premium/eletricista/site-lp-eletricista.webp" },
  "harmonizacao-facial": { image: "/niche-premium/harmonizacao/harmonizacao-facial-sites-landing-pages.webp" },
};

export const nicheCopy: Record<string, { pt: NicheCopy; en: NicheCopy }> = {
  advogados: {
    pt: {
      l3: "com sobriedade e autoridade",
      mockupAlt: "Exemplo de site para escritório de advocacia aberto em um notebook",
      introTitle: "Uma página que apresenta o seu escritório",
      introMuted: "com clareza e dentro das regras da OAB",
      introText: "Áreas de atuação, trajetória da equipe e canais de contato organizados numa página séria e fácil de ler, para o cliente entender rápido se você pode ajudar no caso dele.",
      portfolio: "Projetos reais de diferentes áreas. Para a advocacia, o foco é apresentar o escritório com seriedade, explicar as áreas de atuação e facilitar o primeiro contato, sempre dentro das regras da OAB.",
      strip: ["Áreas de atuação", "Sobriedade", "Ética da OAB", "Autoridade", "Atendimento online", "SEO jurídico", "WhatsApp do escritório", "Mobile-first"],
      plans: "Do escritório individual à banca com várias áreas: a proposta é montada a partir das áreas de atuação, do público e da forma como você atende.",
      method: "Quem procura um advogado está preocupado e com pressa. A página precisa transmitir confiança logo de cara e deixar claro como falar com o escritório.",
      anatomyRows: [["Hero com as áreas de atuação", "Mostrar em segundos em que você pode ajudar"], ["Sobre o escritório e a equipe", "Transmitir experiência e seriedade"], ["Áreas de atuação detalhadas", "Ajudar o cliente a reconhecer o próprio caso"], ["Como funciona o atendimento", "Explicar o primeiro contato, sem prometer resultado"], ["Perguntas frequentes", "Tirar dúvidas comuns antes da consulta"]],
      anatomyCards: [["Linguagem clara", "Termos jurídicos explicados para quem não é da área."], ["Dentro das regras", "Conteúdo informativo, sem captação irregular nem promessa de resultado."], ["Contato discreto", "WhatsApp e formulário para quem prefere falar em particular."]],
      faq: "As dúvidas mais comuns de advogados antes de criar a presença digital do escritório. Não encontrou a sua?",
      form: "Conte sobre o seu escritório e as áreas em que atua. Retornamos com a melhor estrutura, o prazo e o investimento para o seu projeto.",
      about: "Crio sites e landing pages para escritórios de advocacia que querem uma presença digital séria, clara e alinhada às regras da OAB.",
      tagline: "Sites e landing pages para advogados e escritórios de advocacia, com sobriedade e atendimento 100% online.",
    },
    en: {
      l3: "with sobriety and authority",
      mockupAlt: "Example of a law firm website open on a laptop",
      introTitle: "A page that presents your firm",
      introMuted: "clearly and within the bar's rules",
      introText: "Practice areas, the team's background and contact channels organized on a serious, easy-to-read page, so clients quickly understand whether you can help with their case.",
      portfolio: "Real projects from different industries. For law firms, the focus is presenting the practice seriously, explaining practice areas and making the first contact easy, always within the Brazilian Bar (OAB) rules.",
      strip: ["Practice areas", "Sobriety", "OAB ethics", "Authority", "Online service", "Legal SEO", "Firm WhatsApp", "Mobile-first"],
      plans: "From solo lawyers to firms with several practice areas: each proposal is built from your practice areas, your audience and how you serve clients.",
      method: "People looking for a lawyer are worried and in a hurry. The page has to build trust right away and make it clear how to reach the firm.",
      anatomyRows: [["Hero with practice areas", "Show in seconds how you can help"], ["About the firm and team", "Convey experience and seriousness"], ["Detailed practice areas", "Help clients recognize their own case"], ["How the service works", "Explain the first contact without promising results"], ["FAQ", "Answer common questions before the consultation"]],
      anatomyCards: [["Clear language", "Legal terms explained for non-lawyers."], ["Within the rules", "Informative content, no improper solicitation or promised outcomes."], ["Discreet contact", "WhatsApp and a form for those who prefer to talk privately."]],
      faq: "The most common questions from lawyers before building the firm's online presence. Didn't find yours?",
      form: "Tell us about your firm and practice areas. We'll get back with the best structure, timeline and investment for your project.",
      about: "I build websites and landing pages for law firms that want a serious, clear online presence aligned with the OAB rules.",
      tagline: "Websites and landing pages for lawyers and law firms, with sobriety and 100% online service.",
    },
  },
  dentistas: {
    pt: {
      l3: "que passam segurança ao paciente",
      mockupAlt: "Exemplo ilustrativo de site para clínica odontológica no notebook, tablet e celular",
      introTitle: "Uma presença digital à altura",
      introMuted: "do cuidado do seu consultório",
      introText: "Tratamentos, estrutura, equipe e agendamento apresentados com clareza, para o paciente chegar à consulta já confiando na clínica. Tudo dentro das normas do CFO.",
      portfolio: "Projetos reais de diferentes áreas, incluindo clínicas odontológicas. O objetivo é sempre o mesmo: mostrar os tratamentos com clareza e facilitar o agendamento.",
      strip: ["Tratamentos", "Agendamento fácil", "Normas do CFO", "Clínica geral", "Ortodontia", "Implantes", "Estética dental", "Mobile-first"],
      plans: "Do consultório individual à clínica com vários especialistas: a proposta é montada conforme os tratamentos, a equipe e a forma de agendamento.",
      method: "O paciente quer saber se a clínica é confiável, se faz o tratamento que ele precisa e como agendar. A página responde isso nessa ordem.",
      anatomyRows: [["Hero com a especialidade da clínica", "Mostrar em segundos o que a clínica oferece"], ["Equipe e estrutura", "Transmitir cuidado e segurança"], ["Tratamentos", "Explicar cada procedimento em linguagem simples"], ["Como agendar", "Deixar o caminho até a consulta claro"], ["Perguntas frequentes", "Responder medo, dor e formas de pagamento"]],
      anatomyCards: [["Tratamentos explicados", "Cada procedimento descrito sem jargão, para o paciente entender."], ["Dentro das normas", "Conteúdo alinhado ao CFO/CRO, inclusive no uso de imagens."], ["Agendamento direto", "WhatsApp e formulário sempre à mão no celular."]],
      faq: "As dúvidas mais comuns de dentistas antes de criar o site ou a landing page da clínica. Não encontrou a sua?",
      form: "Conte sobre a sua clínica, os tratamentos e como você agenda hoje. Retornamos com a melhor estrutura, o prazo e o investimento.",
      about: "Crio sites e landing pages para dentistas e clínicas odontológicas que querem passar segurança e facilitar o agendamento.",
      tagline: "Sites e landing pages para dentistas e clínicas odontológicas, com atendimento 100% online.",
    },
    en: {
      l3: "that make patients feel safe",
      mockupAlt: "Illustrative example of a dental clinic website on laptop, tablet and phone",
      introTitle: "An online presence that matches",
      introMuted: "the care of your practice",
      introText: "Treatments, facilities, team and booking presented clearly, so patients arrive at the appointment already trusting the clinic. All within the dental council rules.",
      portfolio: "Real projects from different industries, including dental clinics. The goal is always the same: present treatments clearly and make booking easy.",
      strip: ["Treatments", "Easy booking", "CFO rules", "General dentistry", "Orthodontics", "Implants", "Cosmetic dentistry", "Mobile-first"],
      plans: "From solo practices to clinics with several specialists: each proposal is built around your treatments, team and booking process.",
      method: "Patients want to know if the clinic is trustworthy, if it offers the treatment they need and how to book. The page answers that, in that order.",
      anatomyRows: [["Hero with the clinic's specialty", "Show in seconds what the clinic offers"], ["Team and facilities", "Convey care and safety"], ["Treatments", "Explain each procedure in plain language"], ["How to book", "Make the path to the appointment clear"], ["FAQ", "Address fear, pain and payment options"]],
      anatomyCards: [["Treatments explained", "Each procedure described without jargon, so patients understand."], ["Within the rules", "Content aligned with the dental council (CFO/CRO), including images."], ["Direct booking", "WhatsApp and a form always at hand on mobile."]],
      faq: "The most common questions from dentists before creating the clinic's website or landing page. Didn't find yours?",
      form: "Tell us about your clinic, treatments and how you book today. We'll get back with the best structure, timeline and investment.",
      about: "I build websites and landing pages for dentists and dental clinics that want to make patients feel safe and booking easy.",
      tagline: "Websites and landing pages for dentists and dental clinics, with 100% online service.",
    },
  },
  "higienizacao-estofados": {
    pt: {
      l3: "que enchem a agenda de orçamentos",
      mockupAlt: "Exemplo ilustrativo de site de higienização de estofados aberto no celular",
      introTitle: "Mostre o seu serviço",
      introMuted: "antes de o cliente pedir o orçamento",
      introText: "Tipos de estofado, regiões atendidas e como funciona a higienização explicados de forma objetiva, com o pedido de orçamento a um toque pelo WhatsApp.",
      portfolio: "Projetos reais de diferentes áreas, incluindo higienização de estofados. O foco é mostrar o serviço, as regiões atendidas e levar direto ao pedido de orçamento.",
      strip: ["Sofás", "Colchões", "Poltronas", "Bancos automotivos", "Regiões atendidas", "Orçamento rápido", "Antes e depois", "Mobile-first"],
      plans: "Do profissional autônomo à empresa com equipe: a proposta é montada conforme os serviços, as regiões atendidas e a forma de orçamento.",
      method: "Quem procura higienização quer saber se você atende na região, o que limpa e quanto custa. A página responde isso rápido e leva ao WhatsApp.",
      anatomyRows: [["Hero com o serviço e a região", "Mostrar em segundos o que você limpa e onde atende"], ["Fotos de antes e depois", "Provar o cuidado com cada peça"], ["Serviços e tipos de tecido", "Mostrar sofás, colchões, poltronas e bancos"], ["Como funciona o orçamento", "Explicar fotos, visita e prazo"], ["Perguntas frequentes", "Tirar dúvidas sobre secagem, produtos e manchas"]],
      anatomyCards: [["Regiões em destaque", "Bairros e cidades atendidos aparecem logo no começo."], ["Promessas reais", "Sem garantir a remoção de toda mancha: só o que é verdade."], ["Orçamento por foto", "WhatsApp pronto para receber a foto do estofado."]],
      faq: "As dúvidas mais comuns de empresas de higienização antes de criar o site ou a landing page. Não encontrou a sua?",
      form: "Conte quais serviços você oferece e onde atende. Retornamos com a melhor estrutura, o prazo e o investimento.",
      about: "Crio sites e landing pages para empresas de higienização de estofados que querem receber mais pedidos de orçamento da sua região.",
      tagline: "Sites e landing pages para higienização de estofados, feitos para gerar pedidos de orçamento. Atendimento 100% online.",
    },
    en: {
      l3: "that fill your schedule with quotes",
      mockupAlt: "Illustrative example of an upholstery cleaning website on a phone",
      introTitle: "Show your service",
      introMuted: "before the client asks for a quote",
      introText: "Upholstery types, service areas and how the cleaning works explained objectively, with the quote request one tap away on WhatsApp.",
      portfolio: "Real projects from different industries, including upholstery cleaning. The focus is showing the service, the areas served and leading straight to a quote request.",
      strip: ["Sofas", "Mattresses", "Armchairs", "Car seats", "Areas served", "Fast quotes", "Before and after", "Mobile-first"],
      plans: "From solo professionals to companies with a team: each proposal is built around your services, areas served and quote process.",
      method: "People looking for upholstery cleaning want to know if you serve their area, what you clean and how much it costs. The page answers that fast and leads to WhatsApp.",
      anatomyRows: [["Hero with service and area", "Show in seconds what you clean and where"], ["Before and after photos", "Prove the care with each piece"], ["Services and fabric types", "Show sofas, mattresses, armchairs and seats"], ["How quotes work", "Explain photos, visit and timeline"], ["FAQ", "Answer questions about drying, products and stains"]],
      anatomyCards: [["Areas up front", "Neighborhoods and cities served appear right at the start."], ["Honest promises", "No guarantee that every stain comes out: only what's true."], ["Quote by photo", "WhatsApp ready to receive a photo of the piece."]],
      faq: "The most common questions from cleaning companies before creating a website or landing page. Didn't find yours?",
      form: "Tell us which services you offer and where. We'll get back with the best structure, timeline and investment.",
      about: "I build websites and landing pages for upholstery cleaning companies that want more quote requests from their area.",
      tagline: "Websites and landing pages for upholstery cleaning, built to generate quote requests. 100% online service.",
    },
  },
  psicologos: {
    pt: {
      l3: "com acolhimento e ética",
      mockupAlt: "Exemplo ilustrativo de site para psicólogo aberto em um notebook",
      introTitle: "Uma página acolhedora",
      introMuted: "para o primeiro contato com o paciente",
      introText: "Abordagem, atendimento online e presencial e forma de agendamento apresentados com cuidado, para quem procura ajuda se sentir à vontade para escrever. Conteúdo alinhado às orientações do CFP.",
      portfolio: "Projetos reais de diferentes áreas. Para a psicologia, o foco é acolher quem chega, explicar a abordagem e as modalidades de atendimento e facilitar o primeiro contato.",
      strip: ["Acolhimento", "Atendimento online", "Presencial", "Normas do CFP", "Abordagens", "Sigilo", "Agendamento", "Mobile-first"],
      plans: "Do consultório individual ao espaço com vários profissionais: a proposta é montada conforme as abordagens, as modalidades e a forma de agendamento.",
      method: "Quem busca terapia muitas vezes demora a dar o primeiro passo. A página precisa acolher, explicar como funciona e tornar o contato simples e discreto.",
      anatomyRows: [["Hero acolhedora", "Fazer a pessoa se sentir bem-vinda"], ["Sobre você e sua formação", "Criar confiança com o profissional"], ["Abordagens e modalidades", "Explicar online, presencial e o tipo de terapia"], ["Como é a primeira sessão", "Reduzir a insegurança do primeiro contato"], ["Perguntas frequentes", "Responder valores, sigilo e duração"]],
      anatomyCards: [["Tom acolhedor", "Textos calmos, sem pressão e sem promessas terapêuticas."], ["Dentro das normas", "Conteúdo alinhado às orientações do CFP/CRP."], ["Contato discreto", "WhatsApp e formulário para quem prefere escrever."]],
      faq: "As dúvidas mais comuns de psicólogos antes de criar o site ou a landing page do consultório. Não encontrou a sua?",
      form: "Conte sobre o seu atendimento, as abordagens e as modalidades. Retornamos com a melhor estrutura, o prazo e o investimento.",
      about: "Crio sites e landing pages para psicólogos que querem uma presença digital acolhedora, ética e fácil de entender.",
      tagline: "Sites e landing pages para psicólogos e consultórios de psicologia, com atendimento 100% online.",
    },
    en: {
      l3: "with warmth and ethics",
      mockupAlt: "Illustrative example of a psychologist's website on a laptop",
      introTitle: "A welcoming page",
      introMuted: "for the first contact with your client",
      introText: "Approach, online and in-person sessions and how to book presented with care, so people looking for help feel comfortable reaching out. Content aligned with the psychology council guidelines.",
      portfolio: "Real projects from different industries. For psychology, the focus is welcoming visitors, explaining your approach and session types, and making the first contact easy.",
      strip: ["Warmth", "Online sessions", "In person", "CFP rules", "Approaches", "Confidentiality", "Booking", "Mobile-first"],
      plans: "From solo practices to spaces with several professionals: each proposal is built around your approaches, session types and booking process.",
      method: "People seeking therapy often take a while to take the first step. The page has to welcome them, explain how it works and make contact simple and discreet.",
      anatomyRows: [["Welcoming hero", "Make the visitor feel welcome"], ["About you and your training", "Build trust in the professional"], ["Approaches and session types", "Explain online, in person and the type of therapy"], ["What the first session is like", "Reduce first-contact anxiety"], ["FAQ", "Answer fees, confidentiality and duration"]],
      anatomyCards: [["Warm tone", "Calm texts, no pressure and no therapeutic promises."], ["Within the rules", "Content aligned with the psychology council (CFP/CRP) guidelines."], ["Discreet contact", "WhatsApp and a form for those who prefer to write."]],
      faq: "The most common questions from psychologists before creating the practice's website or landing page. Didn't find yours?",
      form: "Tell us about your practice, approaches and session types. We'll get back with the best structure, timeline and investment.",
      about: "I build websites and landing pages for psychologists who want a warm, ethical online presence that's easy to understand.",
      tagline: "Websites and landing pages for psychologists and psychology practices, with 100% online service.",
    },
  },
  barbearias: {
    pt: {
      l3: "com estilo e agenda cheia",
      mockupAlt: "Site de barbearia desenvolvido pela K7 Sites aberto em um notebook",
      introTitle: "A identidade da sua barbearia",
      introMuted: "também no digital",
      introText: "Serviços, combos, fotos do espaço e agendamento num só lugar, com o visual da sua marca e o WhatsApp sempre à mão.",
      portfolio: "Projetos reais de diferentes áreas, incluindo barbearia. O foco é mostrar o estilo da casa, os serviços e deixar o agendamento a um toque.",
      strip: ["Corte", "Barba", "Combos", "Agendamento", "Estilo da casa", "Galeria", "Localização", "Mobile-first"],
      plans: "Da barbearia de uma cadeira à rede com várias unidades: a proposta é montada conforme os serviços, a identidade da casa e a forma de agendamento.",
      method: "O cliente de barbearia decide pelo estilo e pela facilidade de marcar. A página mostra o ambiente, os serviços e leva direto ao agendamento.",
      anatomyRows: [["Hero com a identidade da casa", "Mostrar em segundos o estilo da barbearia"], ["Galeria de cortes e ambiente", "Deixar o cliente ver o resultado e o espaço"], ["Serviços e combos", "Apresentar corte, barba e pacotes"], ["Agendamento", "Marcar horário em poucos toques"], ["Localização e perguntas", "Endereço, horários e dúvidas comuns"]],
      anatomyCards: [["Identidade forte", "Cores, fotos e textos com a cara da sua barbearia."], ["Preços informativos", "Serviços e valores de referência, se fizer sentido para você."], ["Agenda a um toque", "WhatsApp ou link de agendamento sempre visível."]],
      faq: "As dúvidas mais comuns de barbearias antes de criar o site ou a landing page. Não encontrou a sua?",
      form: "Conte sobre a sua barbearia, os serviços e como você agenda hoje. Retornamos com a melhor estrutura, o prazo e o investimento.",
      about: "Crio sites e landing pages para barbearias que querem mostrar o seu estilo e facilitar o agendamento dos clientes.",
      tagline: "Sites e landing pages para barbearias, com estilo e foco em agendamento. Atendimento 100% online.",
    },
    en: {
      l3: "with style and a full schedule",
      mockupAlt: "Barbershop website built by K7 Sites open on a laptop",
      introTitle: "Your barbershop's identity",
      introMuted: "online too",
      introText: "Services, combos, photos of the space and booking in one place, with your brand's look and WhatsApp always at hand.",
      portfolio: "Real projects from different industries, including a barbershop. The focus is showing the shop's style and services, and putting booking one tap away.",
      strip: ["Haircut", "Beard", "Combos", "Booking", "House style", "Gallery", "Location", "Mobile-first"],
      plans: "From one-chair shops to chains with several locations: each proposal is built around your services, your shop's identity and your booking process.",
      method: "Barbershop clients choose by style and by how easy it is to book. The page shows the space and services and leads straight to booking.",
      anatomyRows: [["Hero with the shop's identity", "Show the barbershop's style in seconds"], ["Gallery of cuts and space", "Let clients see the results and the place"], ["Services and combos", "Present haircut, beard and packages"], ["Booking", "Book a slot in a few taps"], ["Location and FAQ", "Address, hours and common questions"]],
      anatomyCards: [["Strong identity", "Colors, photos and texts that look like your shop."], ["Reference prices", "Services and reference prices, if it makes sense for you."], ["One-tap booking", "WhatsApp or booking link always visible."]],
      faq: "The most common questions from barbershops before creating a website or landing page. Didn't find yours?",
      form: "Tell us about your barbershop, services and how you book today. We'll get back with the best structure, timeline and investment.",
      about: "I build websites and landing pages for barbershops that want to show their style and make booking easy.",
      tagline: "Websites and landing pages for barbershops, with style and a focus on booking. 100% online service.",
    },
  },
  eletricistas: {
    pt: {
      l3: "que passam confiança e geram chamados",
      mockupAlt: "Exemplo ilustrativo de site para eletricista aberto em um notebook",
      introTitle: "Confiança para quem precisa",
      introMuted: "de um eletricista agora",
      introText: "Serviços, área de atendimento e cuidados com segurança apresentados de forma direta, para o cliente entender o que você faz e chamar sem complicação.",
      portfolio: "Projetos reais de diferentes áreas, incluindo serviços elétricos e climatização. O foco é mostrar os serviços, a região atendida e facilitar o pedido de orçamento.",
      strip: ["Instalações", "Manutenção", "Quadros elétricos", "Visitas técnicas", "Residencial", "Comercial", "Segurança", "Mobile-first"],
      plans: "Do eletricista autônomo à empresa de instalações: a proposta é montada conforme os serviços, a região atendida e a forma de orçamento.",
      method: "Quem chama um eletricista quer segurança e resposta rápida. A página mostra o que você faz, onde atende e coloca o WhatsApp a um toque.",
      anatomyRows: [["Hero com os serviços e a região", "Mostrar em segundos o que você faz e onde"], ["Experiência e qualificações", "Transmitir segurança com informações reais"], ["Serviços residenciais e comerciais", "Ajudar o cliente a achar o que precisa"], ["Como pedir orçamento", "Explicar visita técnica, prazo e contato"], ["Perguntas frequentes", "Tirar dúvidas sobre segurança e atendimento"]],
      anatomyCards: [["Segurança em primeiro lugar", "Cuidados e qualificações comprovadas, sem inventar certificações."], ["Região clara", "Bairros e cidades atendidos logo no começo."], ["Chamado rápido", "WhatsApp e formulário prontos para emergências e orçamentos."]],
      faq: "As dúvidas mais comuns de eletricistas antes de criar o site ou a landing page. Não encontrou a sua?",
      form: "Conte quais serviços você faz e onde atende. Retornamos com a melhor estrutura, o prazo e o investimento.",
      about: "Crio sites e landing pages para eletricistas e empresas de instalações que querem passar confiança e receber mais pedidos de orçamento.",
      tagline: "Sites e landing pages para eletricistas e empresas de instalações elétricas, com atendimento 100% online.",
    },
    en: {
      l3: "that build trust and bring calls",
      mockupAlt: "Illustrative example of an electrician's website on a laptop",
      introTitle: "Trust for people who need",
      introMuted: "an electrician right now",
      introText: "Services, service area and safety practices presented directly, so clients understand what you do and get in touch without hassle.",
      portfolio: "Real projects from different industries, including electrical and air conditioning services. The focus is showing services and the area served, and making quote requests easy.",
      strip: ["Installations", "Maintenance", "Electrical panels", "Technical visits", "Residential", "Commercial", "Safety", "Mobile-first"],
      plans: "From independent electricians to installation companies: each proposal is built around your services, area served and quote process.",
      method: "People calling an electrician want safety and a quick answer. The page shows what you do and where, and puts WhatsApp one tap away.",
      anatomyRows: [["Hero with services and area", "Show in seconds what you do and where"], ["Experience and qualifications", "Convey safety with real information"], ["Residential and commercial services", "Help clients find what they need"], ["How to request a quote", "Explain technical visit, timeline and contact"], ["FAQ", "Answer questions about safety and service"]],
      anatomyCards: [["Safety first", "Proven care and qualifications, no made-up certifications."], ["Clear service area", "Neighborhoods and cities served right at the start."], ["Fast calls", "WhatsApp and a form ready for emergencies and quotes."]],
      faq: "The most common questions from electricians before creating a website or landing page. Didn't find yours?",
      form: "Tell us which services you offer and where. We'll get back with the best structure, timeline and investment.",
      about: "I build websites and landing pages for electricians and installation companies that want to build trust and get more quote requests.",
      tagline: "Websites and landing pages for electricians and electrical installation companies, with 100% online service.",
    },
  },
  "harmonizacao-facial": {
    pt: {
      l3: "com elegância e responsabilidade",
      mockupAlt: "Exemplo ilustrativo de site de harmonização facial no notebook e no celular",
      introTitle: "Uma apresentação elegante",
      introMuted: "e responsável dos seus procedimentos",
      introText: "Procedimentos, avaliação individual e orientações prévias explicados com responsabilidade, sem promessa de resultado, e com o agendamento da avaliação a um clique.",
      portfolio: "Projetos reais de diferentes áreas. Para a harmonização facial, o foco é apresentar os procedimentos com elegância e responsabilidade e levar à avaliação.",
      strip: ["Avaliação individual", "Preenchimento", "Toxina botulínica", "Bioestimuladores", "Elegância", "Normas do conselho", "Agendamento", "Mobile-first"],
      plans: "Da profissional autônoma à clínica com vários procedimentos: a proposta é montada conforme os procedimentos, o público e a forma de avaliação.",
      method: "Quem pensa em harmonização quer segurança e naturalidade. A página apresenta a profissional, explica os procedimentos e convida para a avaliação.",
      anatomyRows: [["Hero com a proposta da clínica", "Mostrar em segundos o cuidado e o estilo"], ["Sobre a profissional", "Formação e experiência reais"], ["Procedimentos", "Explicar cada técnica com responsabilidade"], ["Como é a avaliação", "Mostrar o primeiro passo, sem promessa de resultado"], ["Perguntas frequentes", "Responder dor, recuperação e cuidados"]],
      anatomyCards: [["Visual elegante", "Identidade sofisticada, que combina com o seu atendimento."], ["Responsabilidade", "Conteúdo dentro das regras do conselho, sem promessa de resultado."], ["Avaliação a um toque", "WhatsApp e formulário para agendar a avaliação."]],
      faq: "As dúvidas mais comuns de profissionais de harmonização facial antes de criar o site ou a landing page. Não encontrou a sua?",
      form: "Conte sobre a sua clínica, os procedimentos e como é a avaliação. Retornamos com a melhor estrutura, o prazo e o investimento.",
      about: "Crio sites e landing pages para clínicas e profissionais de harmonização facial que querem uma presença digital elegante e responsável.",
      tagline: "Sites e landing pages para harmonização facial, com elegância e atendimento 100% online.",
    },
    en: {
      l3: "with elegance and responsibility",
      mockupAlt: "Illustrative example of a facial aesthetics website on laptop and phone",
      introTitle: "An elegant and responsible",
      introMuted: "presentation of your procedures",
      introText: "Procedures, individual assessment and pre-procedure guidance explained responsibly, with no promise of results, and assessment booking one click away.",
      portfolio: "Real projects from different industries. For facial aesthetics, the focus is presenting procedures with elegance and responsibility and leading to an assessment.",
      strip: ["Individual assessment", "Fillers", "Botulinum toxin", "Biostimulators", "Elegance", "Council rules", "Booking", "Mobile-first"],
      plans: "From independent professionals to clinics with many procedures: each proposal is built around your procedures, audience and assessment process.",
      method: "People considering facial aesthetics want safety and natural results. The page presents the professional, explains procedures and invites them to an assessment.",
      anatomyRows: [["Hero with the clinic's proposal", "Show care and style in seconds"], ["About the professional", "Real training and experience"], ["Procedures", "Explain each technique responsibly"], ["What the assessment is like", "Show the first step, without promising results"], ["FAQ", "Answer pain, recovery and aftercare"]],
      anatomyCards: [["Elegant look", "A sophisticated identity that matches your service."], ["Responsibility", "Content within the council rules, with no promised results."], ["One-tap assessment", "WhatsApp and a form to book the assessment."]],
      faq: "The most common questions from facial aesthetics professionals before creating a website or landing page. Didn't find yours?",
      form: "Tell us about your clinic, procedures and assessment. We'll get back with the best structure, timeline and investment.",
      about: "I build websites and landing pages for facial aesthetics clinics and professionals who want an elegant, responsible online presence.",
      tagline: "Websites and landing pages for facial aesthetics, with elegance and 100% online service.",
    },
  },
};

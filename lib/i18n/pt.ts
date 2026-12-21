import type { SiteContent } from "./types";

export const pt: SiteContent = {
  htmlLang: "pt-BR",
  nav: {
    home: "Início",
    impact: "Resultados",
    about: "Sobre",
    experience: "Experiência",
    projects: "Projetos",
    stack: "Stack",
    contact: "Contato",
  },
  navLabel: "Navegação principal",
  languageSwitch: "Mudar idioma",
  hero: {
    badge: "Disponível para novos projetos",
    titleAccent: "Desenvolvedor Full Stack.",
    subtitle:
      "Desenvolvo sistemas web de ponta a ponta com TypeScript, React, Node.js e PostgreSQL. Meu trabalho mais recente, um CRM com IA e um e‑commerce, eliminou R$ 340 mil por ano em custos de software.",
    ctaProjects: "Ver projetos",
  },
  cv: { label: "Baixar currículo", other: "Versão em inglês" },
  copyEmail: { button: "Copiar e-mail", copied: "E-mail copiado!", ariaLabel: "Copiar e-mail" },
  about: {
    eyebrow: "Sobre",
    title: "Do banco de dados ao deploy.",
    description:
      "Desenvolvo produtos que resolvem problemas reais de operação: atendimento, vendas, integração com ERPs e automações.",
    greeting: "Olá, eu sou o",
    tagline: "Desenvolvedor Full Stack Pleno · Next.js, Node.js e PostgreSQL",
    bio1Before: "Hoje cuido de todo o ecossistema digital da",
    bio1After:
      ": criei do zero o CRM com IA que centraliza atendimento, campanhas, cobrança e inteligência comercial, e o e-commerce ligado ao ERP.",
    bio2Before: "Em paralelo, evoluo o",
    bio2Middle: "para a Avodah Optical e sou co-fundador da",
    bio2After:
      ", onde construímos software sob medida. Gosto de código tipado, infraestrutura simples e entregas que chegam em produção.",
    ctaExperience: "Ver experiência",
    ctaWhatsapp: "Falar no WhatsApp",
    whatsappMessage: "Olá, Christofer! Vi seu portfólio e gostaria de conversar.",
    available: "Aberto a propostas",
    basedIn: "Baseado em",
    location: "Goiânia, GO, Brasil",
    workMode: "Remoto ou híbrido",
    role: "Desenvolvedor Full Stack Pleno",
    educationTitle: "Formação",
    currentTitle: "Atuação atual",
    strengthsTitle: "Por que me chamar para o time",
    stackTitle: "Stack do dia a dia",
  },
  stats: [
    { value: "6", label: "ferramentas pagas substituídas por um CRM próprio" },
    { value: "+600", label: "endpoints REST em um único produto" },
    { value: "2", label: "ERPs integrados (VMSET e WinThor)" },
  ],
  education: [
    {
      kind: "Pós-graduação",
      period: "2025 a 2026",
      course: "Pós-graduação em Desenvolvimento de Sistemas em Java",
      school: "Faculdade Iguaçu",
    },
    {
      kind: "Graduação",
      period: "2023 a 2025",
      course: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
      school: "UNIP (Universidade Paulista)",
    },
  ],
  strengths: [
    {
      title: "Ponta a ponta",
      text: "Front, back, mobile, banco e infraestrutura. Levo a feature da ideia ao deploy sem depender de outra equipe.",
    },
    {
      title: "Integrações que o negócio usa",
      text: "WhatsApp Cloud API, ERPs em Oracle (VMSET e WinThor), pagamentos e SEFAZ.",
    },
    {
      title: "Produção de verdade",
      text: "Sistemas usados todo dia por vendas e atendimento, com Docker, VPS Linux e deploy sem downtime.",
    },
    {
      title: "Visão de produto",
      text: "Como co-founder da Comply, penso em prazo, custo e resultado para o cliente, não só em código.",
    },
  ],
  impact: {
    eyebrow: "Resultados",
    title: "Dois meses, dois sistemas no ar.",
    description:
      "Entrei na Óticas Brasil em outubro de 2026. Desde então, substituí sete mensalidades por um CRM e um e-commerce próprios, usados no dia a dia da rede de lojas.",
    kpis: [
      { value: "R$ 340 mil", label: "por ano a menos em mensalidades de software" },
      { value: "R$ 470 mil+", label: "em vendas vindas de conversas no CRM, em 21 dias" },
      { value: "R$ 230 mil+", label: "em vendas vindas de campanhas do CRM, em 21 dias" },
    ],
    footnote:
      "Vendas de 1 a 21 de dezembro de 2026, os primeiros 21 dias do CRM em operação. Economia: R$ 328.680 com o CRM e R$ 12.000 com o e-commerce por ano.",
    archTitle: "Arquitetura dos dois sistemas",
    archText:
      "TypeScript de ponta a ponta, em containers Docker num servidor Linux dedicado. PgBouncer gerencia as conexões com o PostgreSQL, Redis faz o cache e cada deploy entra no ar sem derrubar o sistema.",
    crm: {
      kind: "CRM com IA",
      title: "Um CRM no lugar de seis ferramentas",
      summary:
        "Atendimento, marketing, cobrança e gestão ficavam espalhados em contratos separados. Hoje tudo acontece no mesmo sistema, com os dados do ERP.",
      points: [
        {
          title: "Atendimento e vendas no WhatsApp",
          text: "A IA consulta o estoque, lê fotos e receitas e passa a conversa para um vendedor quando precisa.",
        },
        {
          title: "Campanhas com venda atribuída",
          text: "Cada disparo mostra quem comprou depois e quanto a campanha faturou.",
        },
        {
          title: "Por que a venda subiu ou caiu",
          text: "O painel explica as variações por loja, produto e perfil de cliente, como faixa etária. Dispensa o Power BI.",
        },
        {
          title: "O que comprar e o que remanejar",
          text: "Aponta estoque sobrando ou faltando e indica de qual loja a peça sai e para qual vai.",
        },
      ],
      replacedTitle: "O que saiu de cena",
      replaced: [
        { tool: "SellFlux", use: "Atendimento no WhatsApp" },
        { tool: "Selbie", use: "Campanhas no WhatsApp" },
        { tool: "IndeCX", use: "Pesquisas de NPS" },
        { tool: "Suri", use: "Régua de cobrança" },
        { tool: "BuzzLead", use: "Indicações premiadas" },
        { tool: "ClearSale", use: "Antifraude" },
      ],
      replacedTotal: "R$ 27.390 por mês que deixaram de ser pagos",
    },
    shop: {
      kind: "E-commerce",
      title: "Uma loja virtual que conversa com o ERP",
      summary:
        "Loja completa, do catálogo ao painel administrativo, no lugar de uma plataforma de R$ 1.000 por mês.",
      points: [
        {
          title: "Feita para vender",
          text: "Ofertas relâmpago, kits, cupons, indicação premiada, compra sem cadastro e quiz para escolher os óculos.",
        },
        {
          title: "Ligada ao CRM",
          text: "Sacola abandonada, Pix pendente e produto de volta ao estoque viram mensagem no WhatsApp.",
        },
      ],
      cta: "Visitar a loja",
      imageAlt: "Página inicial da loja virtual da Óticas Brasil",
      flowTitle: "Do pagamento à entrega, sem digitação",
      flow: ["Pagamento aprovado", "Pedido gravado e faturado no ERP via API", "Etiqueta dos Correios gerada", "Cliente acompanha o rastreio no site"],
    },
  },
  experience: {
    eyebrow: "Experiência",
    title: "Onde venho construindo.",
    description: "Três frentes ativas hoje e uma trajetória sempre perto da operação do negócio.",
    items: {
      oticas: {
        role: "Desenvolvedor Full Stack",
        period: "Out 2026 · Atual",
        summary:
          "Criei do zero o CRM e o e-commerce da rede. Juntos, eliminaram R$ 340 mil por ano em mensalidades de software.",
        highlights: [
          "6 ferramentas substituídas",
          "R$ 470 mil+ em vendas por conversas",
          "R$ 230 mil+ em vendas por campanhas",
          "Pedidos faturados no ERP via API",
          "Deploy sem downtime",
        ],
      },
      avodah: {
        role: "Desenvolvedor Full Stack (Contrato)",
        period: "Atual",
        summary: "Arquitetura do Avodah SAC, hub de atendimento da distribuidora.",
        highlights: ["Hub de atendimento", "Integração com WhatsApp", "CRM de vendas", "Base de conhecimento"],
      },
      comply: {
        role: "Co-founder",
        period: "Atual",
        summary: "Software sob medida, de landing pages a sistemas web complexos.",
        highlights: ["Landing pages de conversão", "SaaS sob medida", "Deploy e infraestrutura"],
      },
      bluetech: {
        role: "Desenvolvedor Full Stack",
        period: "Dez 2025 a set 2026",
        summary: "Sistemas corporativos de RH e gestão.",
        highlights: ["React / Next.js", "Reconhecimento facial", "App de ponto em Flutter", "APIs REST na AWS"],
      },
      r3: {
        role: "Analista de Sistemas & Desenvolvedor Full Stack",
        period: "Out 2024 a dez 2025",
        summary: "Sistemas internos e integrações com ERP.",
        highlights: ["Sistemas web internos", "Integração ERP WinThor"],
      },
    },
  },
  projects: {
    eyebrow: "Projetos",
    title: "Produtos que estão no ar.",
    description: "SaaS, plataformas corporativas, automações e landing pages de alta conversão.",
    featured: "Destaque",
    open: "Abrir",
    previewAlt: "Prévia do projeto",
    items: {
      oticas: {
        title: "Óticas Brasil",
        description:
          "E-commerce completo integrado ao ERP e ao CRM da rede: checkout, frete dos Correios, ofertas, indicação premiada e painel administrativo.",
      },
      people: {
        title: "Valeris People",
        description:
          "Plataforma corporativa de RH e ponto eletrônico: +600 endpoints REST, reconhecimento facial, push e app Flutter multiplataforma (Web, Mobile, Desktop e TV).",
      },
      easynfe: {
        title: "Easy-NFe",
        description:
          "SaaS multiempresa para emissão de NF-e e NFC-e no navegador, com certificado A1, SEFAZ, DANFE em PDF e cobrança recorrente via Pix, boleto e cartão.",
      },
      cardamovie: {
        title: "CardaMovie",
        description:
          "Landing page do primeiro cardápio digital em vídeo do Brasil: cada prato ganha um vídeo curto via QR Code. Animações em WebGL e GSAP.",
      },
      hitched: {
        title: "Hitched",
        description:
          "Plataforma de casamentos com site personalizado, memórias dos convidados via QR code, fundo de lua de mel e pagamento via Stripe.",
      },
      pratica: {
        title: "Prática Soluções Empresariais",
        description:
          "Landing page de geração de leads com calculadoras trabalhistas gratuitas que qualificam o contato e o levam ao WhatsApp.",
      },
      gaia: {
        title: "Gaia Eletrônica",
        description:
          "Site para assistência técnica de notebooks e placas: hero 3D com componentes de hardware, processo em 4 passos e orçamento direto no WhatsApp.",
      },
      studiomova: {
        title: "Studio MOVA",
        description:
          "Landing page de academia boutique em Brasília, com animações de scroll em GSAP e agendamento de aula avaliativa.",
      },
      monster: {
        title: "Monster Energy (conceito)",
        description:
          "Conceito de redesign da landing page da Monster Energy, com tipografia expressiva e lata em destaque. Peça de portfólio, não oficial.",
      },
      daps: {
        title: "Daps Energy",
        description:
          "Landing page de e-commerce para tiras de menta com cafeína: sabores, como funciona, avaliações e carrinho.",
      },
      bluetech: {
        title: "Bluetech Window Films",
        description:
          "Site institucional da principal distribuidora de películas do Sul, Sudeste e DF, com mosaico de vídeo no hero e canal de parceiros.",
      },
      comply: {
        title: "Comply",
        description:
          "Site da minha empresa de software sob medida: serviços, portfólio, blog e versão em inglês, com hero ilustrado e animado.",
      },
      integra: {
        title: "Íntegra Consultoria",
        description:
          "Site de consultoria de marketing com manifesto, serviços, portfólio, planos e tema claro/escuro.",
      },
      pomerode: {
        title: "Pomerode Auto Center",
        description:
          "Landing page de oficina mecânica focada em agendamento pelo WhatsApp, com serviços, prazos e avaliações do Google.",
      },
    },
  },
  stack: {
    eyebrow: "Stack",
    title: "Ferramentas que uso em produção.",
    description:
      "Next.js, React e TypeScript no front; Node.js, PostgreSQL e ORMs no back; Docker, Linux, PgBouncer, Redis e Cloudflare na infra, com automações em Bash, Node.js e Python.",
  },
  mobile: {
    eyebrow: "Mobile",
    title: "Apps para Android e iOS, publicados nas lojas.",
    description:
      "Desenvolvo apps em Flutter com um único código para as duas plataformas, do primeiro protótipo à aprovação na Google Play e na App Store.",
    points: [
      { title: "Flutter multiplataforma", text: "Um código para Android e iOS, com performance nativa." },
      { title: "Publicação nas lojas", text: "Build assinado, fichas e aprovação na Google Play e na App Store." },
      { title: "Integrado ao back-end", text: "Mesmas APIs, autenticação e notificações push do sistema web." },
      { title: "Recursos do aparelho", text: "Câmera e reconhecimento facial, como no app de ponto da Bluetech." },
    ],
    storesTitle: "Publicação em",
    available: "Disponível na",
  },
  contact: {
    eyebrow: "Contato",
    titleBefore: "Vamos construir algo",
    titleAccent: "que vai para produção?",
    description: "Projetos, oportunidades ou uma conversa sobre arquitetura. Respondo rápido.",
    phone: "Telefone",
  },
  footer: "Next.js · TypeScript · Tailwind CSS · Framer Motion",
};

export const siteConfig = {
  name: "Nexa Dominus",
  tagline: "Domine o digital.",
  description:
    "Criamos sites de alta performance, gerenciamos seu tráfego pago e analisamos seu negócio para gerar resultados reais.",
  url: "https://nexadominus.com.br",
  whatsapp: "https://wa.me/5511999999999",
  phone: "(11) 99999-9999",
  email: "contato@nexadominus.com.br",
  instagram: "#",
  linkedin: "#",
  address: "São Paulo, SP - Brasil",
  workHours: "Seg-Sex, 9h às 18h",
};

export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  features: string[];
}

export const services: Service[] = [
  {
    slug: "criacao-de-sites",
    title: "Criação de Sites",
    shortDescription:
      "Sites profissionais, rápidos e otimizados para SEO. Desenvolvidos com as melhores tecnologias do mercado.",
    fullDescription:
      "Desenvolvemos sites institucionais, landing pages e e-commerces utilizando Next.js, garantindo performance máxima, SEO nativo e experiência de usuário impecável. Cada projeto é pensado para converter visitantes em clientes.",
    icon: "Globe",
    features: [
      "Design responsivo e moderno",
      "SEO integrado desde a base",
      "Performance otimizada (Core Web Vitals)",
      "Integração com CMS para autonomia",
      "SSL, domínio e hospedagem inclusos",
      "Suporte pós-lançamento",
    ],
  },
  {
    slug: "gestao-de-trafego",
    title: "Gestão de Tráfego",
    shortDescription:
      "Campanhas estratégicas no Google Ads e Meta Ads para atrair clientes qualificados e escalar suas vendas.",
    fullDescription:
      "Gerenciamos suas campanhas de tráfego pago com foco em ROI. Desde a estruturação das campanhas até a otimização contínua, trabalhamos para que cada real investido gere o máximo de retorno possível.",
    icon: "TrendingUp",
    features: [
      "Google Ads (Search, Display, YouTube)",
      "Meta Ads (Facebook e Instagram)",
      "Remarketing e audiências personalizadas",
      "Relatórios semanais de performance",
      "Otimização contínua de campanhas",
      "Tracking avançado com GTM e GA4",
    ],
  },
  {
    slug: "analise-de-negocio",
    title: "Análise de Negócio",
    shortDescription:
      "Diagnóstico completo da presença digital da sua empresa com plano de ação estratégico para crescimento.",
    fullDescription:
      "Realizamos uma análise profunda do seu negócio digital: site, SEO, redes sociais, concorrência e funil de vendas. Entregamos um plano de ação detalhado com prioridades claras para maximizar seus resultados.",
    icon: "BarChart3",
    features: [
      "Auditoria completa do site atual",
      "Análise de concorrência digital",
      "Mapeamento do funil de vendas",
      "Diagnóstico de SEO técnico",
      "Plano de ação priorizado",
      "Consultoria estratégica mensal",
    ],
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Briefing",
    description:
      "Entendemos seu negócio, objetivos e público-alvo para criar uma estratégia personalizada.",
  },
  {
    number: "02",
    title: "Estratégia",
    description:
      "Definimos a arquitetura, tecnologias e abordagem ideal para alcançar seus resultados.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "Criamos um layout moderno e focado em conversão, alinhado à identidade da sua marca.",
  },
  {
    number: "04",
    title: "Desenvolvimento",
    description:
      "Código limpo, performático e otimizado para SEO. Nada de templates genéricos.",
  },
  {
    number: "05",
    title: "Lançamento & Suporte",
    description:
      "Deploy, monitoramento e suporte contínuo. Seu projeto nunca fica abandonado.",
  },
];

export interface CaseStudy {
  title: string;
  category: string;
  result: string;
  image: string;
}

export const caseStudies: CaseStudy[] = [
  {
    title: "E-commerce Fashion",
    category: "Criação de Site + Tráfego",
    result: "+320% em vendas online",
    image: "/cases/placeholder-1.jpg",
  },
  {
    title: "Clínica Odontológica",
    category: "Landing Page + Google Ads",
    result: "85 leads/mês com R$15 por lead",
    image: "/cases/placeholder-2.jpg",
  },
  {
    title: "SaaS B2B",
    category: "Site Institucional + SEO",
    result: "+450% tráfego orgânico em 6 meses",
    image: "/cases/placeholder-3.jpg",
  },
  {
    title: "Escritório de Advocacia",
    category: "Site + Análise de Negócio",
    result: "Primeiro lugar no Google local",
    image: "/cases/placeholder-4.jpg",
  },
  {
    title: "Construtora Regional",
    category: "Site + Meta Ads",
    result: "ROI de 18x em 3 meses",
    image: "/cases/placeholder-5.jpg",
  },
  {
    title: "Startup Fintech",
    category: "Landing Page + Tráfego",
    result: "+2.000 cadastros no lançamento",
    image: "/cases/placeholder-6.jpg",
  },
];

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    name: "Carlos Mendes",
    role: "CEO",
    company: "TechSphere",
    text: "A Nexa Dominus transformou nossa presença digital. O site ficou incrível e as campanhas de tráfego trouxeram resultados que nunca imaginamos. ROI absurdo.",
    rating: 5,
  },
  {
    name: "Ana Beatriz Silva",
    role: "Diretora de Marketing",
    company: "Grupo Vert",
    text: "Profissionalismo e resultados. A análise de negócio abriu nossos olhos para oportunidades que estávamos deixando passar. Recomendo demais.",
    rating: 5,
  },
  {
    name: "Rafael Costa",
    role: "Fundador",
    company: "HealthFit",
    text: "Nosso site antigo era lento e não convertia. O novo site da Nexa carrega em menos de 1 segundo e nossos agendamentos triplicaram.",
    rating: 5,
  },
  {
    name: "Juliana Ferreira",
    role: "Sócia",
    company: "JF Advocacia",
    text: "A gestão de tráfego deles é cirúrgica. Conseguimos leads qualificados a um custo muito abaixo do mercado. Time excepcional.",
    rating: 5,
  },
];

export const stats = [
  { value: "", label: "Sites Rápidos", icon: "Zap" },
  { value: "", label: "Alta performance", icon: "TrendingUp" },
  { value: "", label: "Suporte incluso", icon: "Wrench" },
];

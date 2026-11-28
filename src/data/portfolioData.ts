export interface TrustPillar {
  tag: string;
  title: string;
  description: string;
  icon: 'speed' | 'architecture' | 'immersion' | 'support';
}

export interface ServiceItem {
  title: string;
  description: string;
  benefits: string[];
  whatsappText: string;
  icon: 'ecommerce' | 'business' | 'booking' | 'webapp' | 'payment' | 'seo';
}

export interface CaseStudy {
  id: number;
  urlLabel: string;
  kpiLabel: string;
  kpiValue: string;
  kpiColor: string;
  bars: number[];
  category: string;
  title: string;
  description: string;
  modalDescription: string;
  techTags: string[];
  modalTags: string[];
  whatsappText: string;
  is3DLiveDemo?: boolean;
}

export interface ProcessPhase {
  number: string;
  title: string;
  description: string;
}

export type CurrencyCode = 'BDT' | 'USD' | 'PKR' | 'INR';

export interface PricingTier {
  id: string;
  title: string;
  tagline: string;
  prices: Record<CurrencyCode, string>;
  subtext: string;
  features: string[];
  ctaText: string;
  whatsappUrl: string;
  featured?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const WHATSAPP_NUMBER = '8801852093429';
export const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;

export const TRUST_PILLARS: TrustPillar[] = [
  {
    tag: '01 // Speed',
    title: 'Fast & Reliable Delivery',
    description:
      'Clear milestone sprints, transparent progress previews, and on-time production launches without quality shortcuts.',
    icon: 'speed',
  },
  {
    tag: '02 // Architecture',
    title: 'Production-Ready Architecture',
    description:
      'Secure full-stack codebases powered by React, Next.js, Node.js, and clean APIs designed to scale effortlessly.',
    icon: 'architecture',
  },
  {
    tag: '03 // Immersion',
    title: 'Cutting-Edge 3D Web Experiences',
    description:
      'GPU-accelerated Three.js WebGL scenes & Motion physics tuned for 60 FPS across phones, tablets, and desktops.',
    icon: 'immersion',
  },
  {
    tag: '04 // Support',
    title: 'Dedicated Post-Launch Support',
    description:
      'Full deployment, Google Search Console indexing, uptime checks, and responsive long-term maintenance.',
    icon: 'support',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    title: 'E-Commerce Websites',
    description:
      'High-converting online stores with fast product catalogs, smart cart & checkout flows, order tracking, and inventory control.',
    benefits: ['Mobile-First Cart', 'Inventory Sync'],
    whatsappText: 'Hi SrpShourov, I want to build an E-Commerce Website.',
    icon: 'ecommerce',
  },
  {
    title: 'Business Websites & 3D Brands',
    description:
      'Credibility-building company sites and interactive 3D portfolios engineered to impress visitors and capture qualified leads.',
    benefits: ['Lead Capture', 'Three.js Ready'],
    whatsappText: 'Hi SrpShourov, I want to build a Business Website.',
    icon: 'business',
  },
  {
    title: 'Booking & Automation Systems',
    description:
      'Appointment scheduling, client portals, automated WhatsApp/email alerts, and real-time calendar management.',
    benefits: ['Auto Reminders', 'Client Portal'],
    whatsappText: 'Hi SrpShourov, I need a Booking & Automation System.',
    icon: 'booking',
  },
  {
    title: 'Custom Web Applications',
    description:
      'Full-stack SaaS platforms and web apps with custom business logic, role-based dashboards, REST/GraphQL APIs, and databases.',
    benefits: ['React / Next.js', 'Scalable APIs'],
    whatsappText: 'Hi SrpShourov, I need a Custom Web Application.',
    icon: 'webapp',
  },
  {
    title: 'Payment Gateway Integration',
    description:
      'Seamless, secure checkout flows integrating local & global gateways with automated webhook verification and instant receipts.',
    benefits: ['bKash · SSLCommerz', 'Stripe · PayPal'],
    whatsappText: 'Hi SrpShourov, I need Payment Gateway Integration.',
    icon: 'payment',
  },
  {
    title: 'Speed & Technical SEO Optimization',
    description:
      'Core Web Vitals tuning, structured JSON-LD schema, sitemaps, mobile responsiveness, and bug fixes for top Google visibility.',
    benefits: ['95+ PageSpeed', 'Schema & Indexing'],
    whatsappText: 'Hi SrpShourov, I need Speed & SEO Optimization.',
    icon: 'seo',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 0,
    urlLabel: 'store.srpdev.asf.run',
    kpiLabel: 'CHECKOUT // BKASH + SSLCOMMERZ',
    kpiValue: '98 PageSpeed',
    kpiColor: '#22c55e',
    bars: [45, 68, 56, 82, 95],
    category: 'E-Commerce & FinTech',
    title: 'FinEdge Multi-Gateway Storefront',
    description:
      'High-speed online storefront with instant cart drawer, automated order webhooks, and dual bKash, SSLCommerz & Stripe checkout.',
    modalDescription:
      'Built with Next.js App Router, server-side product caching, instant cart drawer, and dual local/international payment integration (bKash, SSLCommerz, Stripe) with automated order verification webhooks.',
    techTags: ['Next.js', 'Node.js', 'bKash / SSLCommerz', 'Stripe'],
    modalTags: ['Next.js', 'Node.js', 'bKash & SSLCommerz', 'Stripe', '98 PageSpeed'],
    whatsappText: 'Hi SrpShourov, I want an E-Commerce store like FinEdge.',
  },
  {
    id: 1,
    urlLabel: '3d.srpdev.asf.run',
    kpiLabel: 'WEBGL STUDIO // 60 FPS',
    kpiValue: 'GPU Accel',
    kpiColor: '#4EA3E0',
    bars: [60, 88, 72, 100, 84],
    category: 'Interactive 3D WebGL',
    title: 'Aura Cybernetic Brand Showcase',
    description:
      'Immersive dark-mode showcase combining custom iridescent Three.js geometry, glassmorphic HUD badges, and Motion choreography.',
    modalDescription:
      'Custom Three.js PBR studio lighting, iridescent materials, interactive gyro physics, and Motion physics choreography engineered for 60 FPS mobile performance.',
    techTags: ['Three.js', 'Motion', 'WebGL', '60 FPS Mobile'],
    modalTags: ['Three.js', 'Motion', 'WebGL', '60 FPS Mobile'],
    whatsappText: 'Hi SrpShourov, I want an Interactive 3D Website.',
    is3DLiveDemo: true,
  },
  {
    id: 2,
    urlLabel: 'app.srpdev.asf.run',
    kpiLabel: 'SAAS BOOKING // API',
    kpiValue: '99.9% Uptime',
    kpiColor: '#a855f7',
    bars: [50, 76, 92, 66, 98],
    category: 'Custom Web Application',
    title: 'PulseBook Booking & Client Portal',
    description:
      'Full-stack scheduling dashboard featuring live slot locking, role-based admin controls, automated alerts, and technical SEO landing pages.',
    modalDescription:
      'Full-stack appointment scheduling SaaS with conflict-free slot locking, role-based dashboards, automated WhatsApp/email reminders, and structured SEO landing pages.',
    techTags: ['React', 'PostgreSQL', 'REST API', 'Technical SEO'],
    modalTags: ['React', 'PostgreSQL', 'REST API', 'Technical SEO'],
    whatsappText: 'Hi SrpShourov, I need a Custom Booking Web App.',
  },
];

export const WHY_CHOOSE_ITEMS: string[] = [
  'Built Around Your Business Needs',
  'E-commerce & Online Store Solutions',
  'Smooth, Responsive, High-Performance Experience',
  'Modern Technologies (React, Next.js, Node.js)',
  'SEO-Friendly & Conversion-Focused Structure',
  'Reliable Delivery & Ongoing Support',
];

export const PROCESS_PHASES: ProcessPhase[] = [
  {
    number: '01',
    title: 'Phase 01: Business Needs & Project Planning',
    description:
      'We discuss your goals, requirements, target audience, and project scope to create a clear development plan.',
  },
  {
    number: '02',
    title: 'Phase 02: Website Design & Development',
    description:
      'Modern, mobile-first design and clean development, keeping you updated with progress previews.',
  },
  {
    number: '03',
    title: 'Phase 03: Backend, Database & Integrations',
    description:
      'Setting up forms, APIs, databases, payment gateways, and content management systems.',
  },
  {
    number: '04',
    title: 'Phase 04: Testing, Launch & Final Delivery',
    description:
      'Complete cross-browser testing, mobile responsiveness checks, speed optimization, and deployment.',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'priceTier1',
    title: 'Starter Website',
    tagline: 'For individuals and small businesses',
    prices: {
      BDT: '৳ 5,000',
      USD: '$120',
      PKR: 'Rs. 25,000',
      INR: '₹ 10,000',
    },
    subtext: 'Starting price • One-time project',
    features: [
      'Professional Website Design',
      'Mobile Responsive Layout',
      'Contact Form & WhatsApp Integration',
      'Fast Loading Speed',
      '1 Month Free Support',
    ],
    ctaText: 'Get Started',
    whatsappUrl: `${WHATSAPP_BASE}?text=Hi%20SRP.dev%2C%20I%20am%20interested%20in%20the%20Starter%20Website%20plan.`,
  },
  {
    id: 'priceTier2',
    title: 'Business Growth',
    tagline: 'For growing brands and eCommerce',
    prices: {
      BDT: '৳ 12,000',
      USD: '$250',
      PKR: 'Rs. 55,000',
      INR: '₹ 22,000',
    },
    subtext: 'Starting price • One-time project',
    features: [
      'Custom Multi-Page Design',
      'E-commerce or Booking Functionality',
      'Payment Gateway Integration',
      'Basic SEO Setup',
      'Admin Dashboard / CMS',
      '3 Months Priority Support',
    ],
    ctaText: 'Get Started',
    whatsappUrl: `${WHATSAPP_BASE}?text=Hi%20SRP.dev%2C%20I%20am%20interested%20in%20the%20Business%20Growth%20plan.`,
    featured: true,
  },
  {
    id: 'priceTier3',
    title: 'Custom Web Solution',
    tagline: 'For specialized business applications',
    prices: {
      BDT: '৳ 24,000+',
      USD: '$450+',
      PKR: 'Rs. 95,000+',
      INR: '₹ 38,000+',
    },
    subtext: 'Custom quote based on scope',
    features: [
      'Fully Custom Web Application',
      'Complex Database & API Integration',
      'User Roles & Permissions',
      'High Performance & Scalability',
      'Full Source Code & Handover',
      'Dedicated Ongoing Support',
    ],
    ctaText: 'Contact for Quote',
    whatsappUrl: `${WHATSAPP_BASE}?text=Hi%20SRP.dev%2C%20I%20need%20a%20Custom%20Web%20Solution.`,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Do I need to provide hosting and a domain?',
    answer:
      "Yes, hosting and domain are provided by the client. If you don't have them yet, I can guide you to choose the best, most cost-effective provider for your needs.",
  },
  {
    question: 'How long does it take to build a website?',
    answer:
      'A simple business website typically takes 1–2 weeks. E-commerce stores and custom web applications take 2–4 weeks depending on the complexity of features and integrations required.',
  },
  {
    question: 'Can you add online payments to my store?',
    answer:
      'Yes! I integrate international payment gateways like Stripe and PayPal, as well as local gateways such as bKash, SSLCommerz, Nagad, and bank transfers with secure checkout flows.',
  },
  {
    question: 'Will my website be mobile-friendly?',
    answer:
      'Every single website I build is developed mobile-first and thoroughly tested on phones, tablets, and desktop screens to ensure an effortless experience everywhere.',
  },
  {
    question: 'Do you provide support after the website is launched?',
    answer:
      'Yes, all projects include post-launch warranty support to fix any issues and ensure smooth operation. Ongoing maintenance agreements are also available.',
  },
];

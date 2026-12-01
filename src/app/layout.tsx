import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Sora } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';

const sora = Sora({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-sora',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono-jb',
  display: 'swap',
});

const SITE_URL = 'https://srpdev.asf.run';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#000000',
  colorScheme: 'dark',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'SRP.dev (srpdev) | SrpShourov — SRP Developer & 3D Web',
    template: '%s | SRP.dev — SrpShourov',
  },
  applicationName: 'SRP.dev',
  description:
    'SRP Developer (SrpShourov / Srpdev) — High-performance web apps, e-commerce with bKash, SSLCommerz & Stripe, and interactive 3D WebGL solutions.',
  keywords: [
    'SRP.dev',
    'srpdev',
    'SRP Developer',
    'SrpShourov',
    'Srp Shourov',
    'Shourov Dev',
    'SRP Web',
    'SRP Web Dev',
    'SRP Web Developer',
    'SRP Web Development',
    'SRP Web Design',
    'SRP Website Developer',
    'SRP Web Solutions',
    'SRP Web Agency',
    'SRP Software Developer',
    'Shourov Developer',
    'Shourov Web Developer',
    'Shourov Portfolio',
    'SRP Web Dev BD',
    'SRP Web Developer Bangladesh',
    'SRP Web Developer Dhaka',
    'Shourov Web Developer Bangladesh',
    'React Developer Bangladesh',
    'Next.js Developer Bangladesh',
    'Three.js Developer',
    'WebGL 3D Portfolio',
    'WordPress Developer Bangladesh',
    'Shopify Developer Bangladesh',
    'Laravel Developer Bangladesh',
    'bKash Payment Gateway Integration',
    'SSLCommerz Integration',
    'Stripe Integration',
    'Technical SEO Optimization',
    'Custom Web Applications',
    'E-Commerce Website Bangladesh',
  ],
  authors: [{ name: 'SrpShourov (SRP Developer)', url: SITE_URL }],
  creator: 'SrpShourov',
  publisher: 'SRP.dev',
  category: 'Web Development & Digital Solutions',
  alternates: {
    canonical: '/',
    languages: {
      en: '/',
      'x-default': '/',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: `${SITE_URL}/`,
    siteName: 'SRP.dev',
    title: 'SRP.dev (srpdev) | SrpShourov — SRP Developer & 3D Web',
    description:
      'SRP Developer (SrpShourov / Srpdev) — High-performance web apps, e-commerce with bKash, SSLCommerz & Stripe, and interactive 3D WebGL solutions.',
    images: [
      {
        url: '/Srplogo.png',
        width: 1254,
        height: 1254,
        alt: 'SRP.dev (SRP Developer) by SrpShourov Logo',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SRP.dev (srpdev) | SrpShourov — SRP Developer & 3D Web',
    description:
      'SRP Developer (SrpShourov / Srpdev) — High-performance web apps, e-commerce with bKash, SSLCommerz & Stripe, and interactive 3D WebGL solutions.',
    images: [
      {
        url: '/Srplogo.png',
        alt: 'SRP Developer Logo',
      },
    ],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    title: 'SRP.dev',
    statusBarStyle: 'black-translucent',
    capable: true,
  },
  other: {
    'color-scheme': 'dark only',
    'supported-color-schemes': 'dark',
    'geo.region': 'BD',
    'geo.placename': 'Bangladesh',
    subject: 'Full-Stack Web Development, Custom Web Applications, E-Commerce & Interactive 3D Websites',
    rating: 'General',
    distribution: 'Global',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'SRP.dev',
      alternateName: [
        'SRP Developer',
        'SRP Web',
        'SRP Web Dev',
        'SRP Web Developer',
        'Srpdev',
        'srpdev',
        'SrpShourov',
        'Srp Shourov',
        'Shourov Dev',
      ],
      description:
        'SRP.dev (SRP Developer / SrpShourov / SRP Web) — High-performance web development, e-commerce, and creative 3D web experiences in Bangladesh and worldwide.',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${SITE_URL}/#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'SRP.dev',
          item: `${SITE_URL}/`,
        },
      ],
    },
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: 'SRP.dev (srpdev) | SrpShourov — SRP Developer & 3D Web',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#service` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/Srplogo.png`,
      },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'SrpShourov',
      alternateName: [
        'Srp Shourov',
        'Shourov',
        'Shourov Dev',
        'Shourov Web Developer',
        'SRP Developer',
        'SRP Web Developer',
        'SRP Web Dev',
        'Srpdev',
        'srpdev',
        'SRP.dev',
      ],
      url: `${SITE_URL}/`,
      jobTitle: 'Full-Stack Web Developer & Technical SEO Specialist',
      image: `${SITE_URL}/Srplogo.png`,
      sameAs: [
        'https://github.com/automation1900-ui',
        'https://www.facebook.com/share/1DHQYHYcpn/',
        'https://www.youtube.com/@SrpShourov',
      ],
      knowsAbout: [
        'Full-Stack Web Development',
        'React, Next.js & TypeScript',
        'Laravel, PHP, WordPress & Shopify',
        'Three.js & WebGL 3D Experiences',
        'E-Commerce & Payment Gateways (bKash, SSLCommerz, Stripe)',
        'Technical SEO & Core Web Vitals',
      ],
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#service`,
      name: 'SRP Developer',
      alternateName: ['SRP Web', 'SRP Web Dev', 'SRP Web Solutions', 'SRP Web Agency', 'SRP.dev', 'Srpdev', 'Shourov Web Development'],
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/Srplogo.png`,
      image: `${SITE_URL}/Srplogo.png`,
      founder: { '@id': `${SITE_URL}/#person` },
      areaServed: ['Bangladesh', 'Dhaka', 'Sylhet', 'Worldwide'],
      telephone: '+8801852093429',
      description:
        'SRP Developer (SRP Web / SrpShourov / SRP.dev) — High-performance custom web applications, WordPress/Shopify/React/Next.js/Laravel websites, e-commerce, and 3D WebGL solutions.',
      sameAs: [
        'https://github.com/automation1900-ui',
        'https://www.facebook.com/share/1DHQYHYcpn/',
        'https://www.youtube.com/@SrpShourov',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Web Development & Digital Solutions',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Custom Web Applications' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'E-Commerce Websites & Online Stores' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Payment Gateway Integration (bKash, SSLCommerz, Stripe)' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Interactive 3D & WebGL Experiences' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Technical SEO & Speed Optimization' } },
        ],
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Do I need to provide hosting and a domain?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Yes, hosting and domain are provided by the client. If you don't have them yet, I can guide you to choose the best, most cost-effective provider for your needs.",
          },
        },
        {
          '@type': 'Question',
          name: 'How long does it take to build a website?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A simple business website typically takes 1-2 weeks. E-commerce stores and custom web applications take 2-4 weeks depending on the complexity of features and integrations required.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can you add online payments to my store?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes! I integrate international payment gateways like Stripe and PayPal, as well as local gateways such as bKash, SSLCommerz, Nagad, and bank transfers with secure checkout flows.',
          },
        },
        {
          '@type': 'Question',
          name: 'Will my website be mobile-friendly?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Every single website I build is developed mobile-first and thoroughly tested on phones, tablets, and desktop screens to ensure an effortless experience everywhere.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do you provide support after the website is launched?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, all projects include post-launch warranty support to fix any issues and ensure smooth operation. Ongoing maintenance agreements are also available.',
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${sora.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import type { FC, ReactNode } from 'react';
import Footer from '@/components/molecules/Footer';
import Navbar from '@/components/molecules/Navbar';
import ServiceWorkerRegister from '@/components/ServiceWorkerRegister';
import './globals.css';

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('awesome-psychology-theme');if(!t){t='awesome-psychology-light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

const inter = Inter({ subsets: ['latin'] });

const GITHUB = 'https://github.com/hieudoanm/awesome-psychology';
const BASE = process.env.NODE_ENV === 'production' ? '/awesome-psychology' : '';
const LOGO =
  process.env.NODE_ENV === 'production'
    ? '/awesome-psychology/logo.svg'
    : '/logo.svg';

const SITE_URL = 'https://hieudoanm.github.io/awesome-psychology';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Awesome Psychology — structured psychology database',
    template: '%s — Awesome Psychology',
  },
  description:
    'A structured, machine-readable catalogue of interactive psychology notes, validated self-report scales and cognitive games.',
  icons: {
    icon: [
      { url: `${BASE}/favicon.ico`, sizes: 'any' },
      { url: `${BASE}/favicon.svg`, type: 'image/svg+xml' },
    ],
    apple: `${BASE}/apple-touch-icon.png`,
  },
  manifest: `${BASE}/manifest.json`,
  keywords: [
    'psychology',
    'awesome list',
    'cognitive games',
    'self-report scales',
    'directory',
  ],
  authors: [{ name: 'hieudoan', url: GITHUB }],
  category: 'science',
  openGraph: {
    title: 'Awesome Psychology — structured psychology database',
    description:
      'Interactive psychology notes, validated self-report scales and cognitive games — structured, searchable and machine-readable.',
    images: ['/og.png'],
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'Awesome Psychology',
      url: `${SITE_URL}/`,
      description:
        'A structured, machine-readable catalogue of interactive psychology notes, validated self-report scales and cognitive games.',
    },
    {
      '@type': 'Dataset',
      name: 'Awesome Psychology Resource Database',
      url: `${SITE_URL}/data/resources.json`,
      description:
        'Structured psychology resource records with stable identifiers, taxonomy, verification metadata and decision metadata.',
      license: 'https://creativecommons.org/publicdomain/zero/1.0/',
      distribution: [
        {
          '@type': 'DataDownload',
          encodingFormat: 'text/csv',
          contentUrl: `${SITE_URL}/data/resources.csv`,
        },
        {
          '@type': 'DataDownload',
          encodingFormat: 'application/json',
          contentUrl: `${SITE_URL}/data/resources.json`,
        },
      ],
    },
  ],
};

export const viewport: Viewport = {
  themeColor: '#10182b',
};

const RootLayout: FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <html
      lang="en"
      data-theme="awesome-psychology-light"
      suppressHydrationWarning
      className={`h-full scroll-smooth antialiased motion-reduce:scroll-auto ${inter.className}`}>
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <ServiceWorkerRegister />
        <Navbar
          name="Awesome Psychology"
          logoSrc={LOGO}
          links={[
            { label: 'Collections', href: '/collections' },
            { label: 'Games', href: '/games/psychology' },
            { label: 'News', href: '/news' },
          ]}
          githubUrl={GITHUB}
        />
        {children}
        <Footer
          name="Awesome Psychology"
          tagline="Interactive psychology catalogue · CC0"
          githubUrl={GITHUB}
        />
      </body>
    </html>
  );
};

export default RootLayout;

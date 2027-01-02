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
    default: 'Awesome Psychology — interactive psychology roadmap',
    template: '%s — Awesome Psychology',
  },
  description:
    'An interactive psychology roadmap through notes, validated self-report scales, reflective practices and cognitive games.',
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
    'roadmap',
  ],
  authors: [{ name: 'hieudoan', url: GITHUB }],
  category: 'science',
  openGraph: {
    title: 'Awesome Psychology — interactive psychology roadmap',
    description:
      'A step-by-step interactive psychology roadmap with notes, scales, reflective practices, games and machine-readable open data.',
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
        'An interactive psychology roadmap through notes, validated self-report scales, reflective practices and cognitive games.',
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
    {
      '@type': 'Dataset',
      name: 'Awesome Psychology Roadmap Dataset',
      url: `${SITE_URL}/data/roadmap.json`,
      description:
        'Stage and group ordering for the interactive psychology roadmap, referencing stable resource identifiers.',
      license: 'https://creativecommons.org/publicdomain/zero/1.0/',
      distribution: [
        {
          '@type': 'DataDownload',
          encodingFormat: 'application/json',
          contentUrl: `${SITE_URL}/data/roadmap.json`,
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
            { label: 'Roadmap', href: '/#roadmap' },
            { label: 'Directory', href: '/#directory' },
            { label: 'Collections', href: '/collections' },
            { label: 'Games', href: '/games/psychology' },
            { label: 'News', href: '/news' },
          ]}
          githubUrl={GITHUB}
        />
        {children}
        <Footer
          name="Awesome Psychology"
          tagline="Interactive psychology roadmap · CC0"
          githubUrl={GITHUB}
        />
      </body>
    </html>
  );
};

export default RootLayout;

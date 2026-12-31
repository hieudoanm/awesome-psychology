import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';
import { Header } from '@/components/organisms/Header';
import { FC, ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Awesome Psychology',
  description:
    'Interactive psychology notes, validated self-report scales and cognitive games.',
  metadataBase: new URL('https://hieudoanm.github.io/awesome-psychology/'),
  openGraph: {
    type: 'website',
    siteName: 'Awesome Psychology',
    url: 'https://hieudoanm.github.io/awesome-psychology/',
    title: 'Awesome Psychology',
    description:
      'Interactive psychology notes, validated self-report scales and cognitive games.',
  },
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Awesome Psychology',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

const RootLayout: FC<{ children: ReactNode }> = ({ children }) => (
  <html lang="en" data-theme="psychology-dark">
    <body className="bg-base-100 text-base-content h-screen overflow-y-auto font-mono">
      <Header />
      {children}
    </body>
  </html>
);

export default RootLayout;

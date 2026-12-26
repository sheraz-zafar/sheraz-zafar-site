import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import './globals.css';
import { siteUrl } from '../lib/site';
import { Analytics } from '../components/analytics';
import { SiteFooter } from '../components/site/footer';
import { SiteHeader } from '../components/site/header';
import { profileTitle, profileDescription } from '../lib/profile';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' });

export const metadata: Metadata = {
  // Canonical and social URLs are set per page; a default here would make the
  // 404 page claim to be the homepage.
  metadataBase: new URL(siteUrl),
  title: profileTitle,
  description: profileDescription,
  applicationName: 'Sheraz Zafar',
  icons: { icon: [{ url: '/assets/sz-monogram.svg', type: 'image/svg+xml' }] },
  authors: [{ name: 'Sheraz Zafar', url: siteUrl }],
  creator: 'Sheraz Zafar',
  publisher: 'Sheraz Zafar',
  category: 'technology',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

export const viewport: Viewport = { themeColor: '#ffffff' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="bg-primary text-primary-foreground sr-only z-50 px-4 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
        <SiteHeader />
        <div id="main" tabIndex={-1} className="outline-none">{children}</div>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}

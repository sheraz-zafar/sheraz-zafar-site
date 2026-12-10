import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import './globals.css';
import './brand.css';
import { siteUrl } from '../lib/site';
import { Analytics } from '../components/analytics';
import { profileTitle, profileDescription } from '../lib/profile';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: profileTitle,
  description: profileDescription,
  applicationName: 'Sheraz Zafar | SaaS Engineering Portfolio',
  icons: { icon: [{ url: '/assets/sz-monogram.svg', type: 'image/svg+xml' }] },
  authors: [{ name: 'Sheraz Zafar', url: siteUrl }],
  creator: 'Sheraz Zafar',
  publisher: 'Sheraz Zafar',
  category: 'technology',
  alternates: { canonical: '/' },
  openGraph: { title: profileTitle, description: profileDescription, url: `${siteUrl}/`, siteName: 'Sheraz Zafar', locale: 'en_US', type: 'profile', images: [{ url: '/assets/sheraz-portrait.png', width: 1254, height: 1254, alt: 'Sheraz Zafar, senior full-stack and SaaS engineer' }] },
  twitter: { card: 'summary_large_image', title: profileTitle, description: profileDescription, images: ['/assets/sheraz-portrait.png'] },
  robots: { index: true, follow: true },
};

const navigation = [
  { label: 'Case studies', href: '/#case-studies' },
  { label: 'Services', href: '/#services' },
  { label: 'About', href: '/#profile' },
];

function Wordmark() {
  return <Link className="site-wordmark" href="/" aria-label="Sheraz Zafar, home">
    <img src="/assets/sz-monogram.svg" width="40" height="40" alt="" />
    <span>Sheraz Zafar<small>Product &amp; Systems Engineering</small></span>
  </Link>;
}

function SiteHeader() {
  return <header className="site-header" id="page-top">
    <div className="site-inner">
      <Wordmark />
      <nav className="site-nav" aria-label="Main navigation">
        {navigation.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <Link className="site-cta" href="/hire/" data-analytics-contact="form">
        Discuss a project <ArrowUpRight size={17} aria-hidden="true" />
      </Link>
    </div>
  </header>;
}

function SiteFooter() {
  return <footer className="site-footer">
    <div className="site-inner">
      <Wordmark />
      <nav aria-label="Footer navigation">
        {navigation.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
        <a href="https://github.com/sheraz-zafar">GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
      </nav>
      <a className="site-top" href="#page-top">Back to top ↑</a>
    </div>
  </footer>;
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader />{children}<SiteFooter /><Analytics /></body></html>;
}

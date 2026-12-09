import type { Metadata } from 'next';
import './globals.css';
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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}<Analytics/></body></html>;
}

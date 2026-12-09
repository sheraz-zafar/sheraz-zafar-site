import type { Metadata } from 'next';
import './globals.css';
import { siteUrl } from '../lib/site';
import { Analytics } from '../components/analytics';

const profileTitle = 'Sheraz Zafar | Senior Software & AI Systems Engineer';
const profileDescription = 'Pakistan-based senior engineer building SaaS products, backend systems, and real-time AI integrations for teams worldwide.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: profileTitle,
  description: profileDescription,
  applicationName: 'Sheraz Zafar — Engineering Portfolio',
  authors: [{ name: 'Sheraz Zafar', url: siteUrl }],
  creator: 'Sheraz Zafar',
  publisher: 'Sheraz Zafar',
  category: 'technology',
  alternates: { canonical: '/' },
  openGraph: { title: profileTitle, description: profileDescription, url: `${siteUrl}/`, siteName: 'Sheraz Zafar', locale: 'en_US', type: 'profile', images: [{ url: '/assets/sheraz-portrait.png', width: 1254, height: 1254, alt: 'Sheraz Zafar, senior software and systems engineer' }] },
  twitter: { card: 'summary_large_image', title: profileTitle, description: profileDescription, images: ['/assets/sheraz-portrait.png'] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Person', '@id': `${siteUrl}/#person`, name: 'Sheraz Zafar', url: `${siteUrl}/`, image: `${siteUrl}/assets/sheraz-portrait.png`, jobTitle: 'Senior Software & AI Systems Engineer', description: profileDescription, email: 'mailto:sherazzafar148@gmail.com', sameAs: ['https://github.com/sheraz-zafar', 'https://www.linkedin.com/in/sheraz-zafar-3a166321b/'], knowsAbout: ['SaaS product engineering', 'Full-stack engineering', 'Production systems engineering', 'AI integration', 'Retrieval augmented generation', 'Real-time systems', 'Distributed workflows', 'Production reliability', 'Next.js', 'React', 'TypeScript', 'Node.js', 'NestJS', 'Laravel', 'Python', 'Django', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker'] },
    { '@type': 'WebSite', '@id': `${siteUrl}/#website`, url: `${siteUrl}/`, name: 'Sheraz Zafar — Product & Systems Engineering', inLanguage: 'en', publisher: { '@id': `${siteUrl}/#person` } },
    { '@type': 'ProfilePage', '@id': `${siteUrl}/#profile`, url: `${siteUrl}/`, name: profileTitle, mainEntity: { '@id': `${siteUrl}/#person` }, isPartOf: { '@id': `${siteUrl}/#website` } },
  ] };
  return <html lang="en"><body>{children}<Analytics/><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} /></body></html>;
}

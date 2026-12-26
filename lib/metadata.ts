import type { Metadata } from 'next';
import { siteUrl } from './site';

const markdownUrl = (path: string) => siteUrl + (path === '/' ? '/index.md' : `${path.replace(/\/$/, '')}.md`);

export const socialImage = { url: `${siteUrl}/assets/social-card.png`, width: 1200, height: 630, alt: 'Sheraz Zafar, senior full-stack and systems engineer' };

export function pageMetadata({ title, description, path, type = 'website' }: { title: string; description: string; path: string; type?: 'website' | 'article' | 'profile' }): Metadata {
  const url = siteUrl + path;
  return {
    title,
    description,
    alternates: { canonical: url, types: { 'text/markdown': markdownUrl(path) } },
    openGraph: { title, description, url, type, siteName: 'Sheraz Zafar', locale: 'en_US', images: [socialImage] },
    twitter: { card: 'summary_large_image', title, description, images: [socialImage] },
  };
}

export function breadcrumbs(path: string, trail: [name: string, path: string][]) {
  return {
    '@type': 'BreadcrumbList', '@id': `${siteUrl}${path}#breadcrumbs`,
    itemListElement: [['Home', '/'] as const, ...trail].map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, item: siteUrl + href })),
  };
}

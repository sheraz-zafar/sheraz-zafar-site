import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { personId, websiteId } from '../../../lib/profile';
import { siteUrl } from '../../../lib/site';

type CaseMeta = {
  slug: string;
  title: string;
  description: string;
  citation?: string;
};

function caseUrl(slug: string) {
  return `${siteUrl}/case-studies/${slug}/`;
}

export function evidenceCaseMetadata({ slug, title, description }: CaseMeta): Metadata {
  const url = caseUrl(slug);
  const pageTitle = `${title} | Sheraz Zafar`;
  const images = [{ url: `${siteUrl}/assets/sheraz-portrait.png`, alt: 'Sheraz Zafar' }];
  return {
    title: pageTitle,
    description,
    alternates: { canonical: url },
    openGraph: { title: pageTitle, description, url, type: 'article', siteName: 'Sheraz Zafar', images },
    twitter: { card: 'summary', title: pageTitle, description, images },
  };
}

export function EvidenceCase({
  meta, label, lead, boundaryTitle, boundary, tags, children,
}: {
  meta: CaseMeta;
  label: string;
  lead: string;
  boundaryTitle: string;
  boundary: string;
  tags: string[];
  children: ReactNode;
}) {
  const url = caseUrl(meta.slug);
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle', '@id': url + '#article', url, headline: meta.title,
        description: meta.description, mainEntityOfPage: url,
        author: { '@type': 'Person', '@id': personId, name: 'Sheraz Zafar', url: siteUrl + '/' },
        isPartOf: { '@id': websiteId },
        ...(meta.citation ? { citation: meta.citation } : {}),
      },
      {
        '@type': 'BreadcrumbList', '@id': url + '#breadcrumbs', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl + '/' },
          { '@type': 'ListItem', position: 2, name: meta.title, item: url },
        ],
      },
    ],
  };

  return <main className="case-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    <header className="case-masthead">
      <Link className="case-brand" href="/">/ SHERAZ ZAFAR</Link>
      <nav aria-label="Case study navigation">
        <Link href="/#case-studies">Case studies</Link>
        <Link href="/hire/">Hire &amp; engagements</Link>
        <Link className="case-nav-cta" href="/#contact">Discuss a project ↗</Link>
      </nav>
    </header>
    <header className="case-hero">
      <div className="case-hero-copy">
        <nav aria-label="Breadcrumb"><Link className="case-back" href="/">Home</Link> / <span aria-current="page">Case study</span></nav>
        <p className="case-eyebrow">{label}</p>
        <h1>{meta.title}</h1>
        <p className="case-eyebrow">By <Link href="/#profile" rel="author">Sheraz Zafar</Link></p>
        <p className="case-lead">{lead}</p>
        <ul className="case-tags" aria-label="Technologies and topics" style={{listStyle: 'none', margin: 0, padding: 0}}>{tags.map((tag) => <li key={tag}><span>{tag}</span></li>)}</ul>
      </div>
      <aside className="evidence-banner" aria-label="Evidence status">
        <span className="evidence-mark">EVIDENCE BOUNDARY</span>
        <h2>{boundaryTitle}</h2><p>{boundary}</p>
      </aside>
    </header>
    {children}
  </main>;
}

export function CaseSection({ n, label, title, children }: {
  n: string; label: string; title: string; children: ReactNode;
}) {
  return <section className="business-view">
    <p className="case-section-kicker">{n} / {label}</p>
    <div className="business-content"><h2>{title}</h2><div>{children}</div></div>
  </section>;
}

export function Architecture({ title, steps }: {
  title: string;
  steps: readonly { title: string; detail: string }[];
}) {
  return <figure aria-label={title} style={{marginInline: 0}}>
    <figcaption><strong>{title}</strong></figcaption>
    <svg aria-hidden="true" viewBox={`0 0 320 ${steps.length * 62 - 8}`} width="320" height={steps.length * 62 - 8} style={{display: 'block', maxWidth: '100%', marginBlockStart: '1rem'}}>
      {steps.map((step, i) => <g key={step.title} transform={`translate(0 ${i * 62})`}>
        <rect x="8" y="1" width="304" height="45" rx="8" fill="none" stroke="currentColor" opacity="0.55"/>
        <text x="160" y="28" textAnchor="middle" fill="currentColor" fontSize="14">{step.title}</text>
        {i < steps.length - 1 && <path d="M160 46v13m-4-5 4 5 4-5" stroke="currentColor" fill="none"/>}
      </g>)}
    </svg>
    <ol style={{paddingInlineStart: '1.5rem', marginBlockEnd: 0}}>
      {steps.map((step) => <li key={step.title} style={{paddingBlock: '0.35rem'}}><strong>{step.title}:</strong> {step.detail}</li>)}
    </ol>
  </figure>;
}

export function RelatedCases({ service, serviceName, current }: { service: string; serviceName: string; current: string }) {
  return <nav aria-label="Related engineering work">
    <ul>
      <li><Link href={service}>{serviceName} ↗</Link></li>
      {current !== 'logistics-quote-comparison' && <li><Link href="/case-studies/logistics-quote-comparison/">Logistics quote comparison ↗</Link></li>}
      {current !== 'cited-document-retrieval' && <li><Link href="/case-studies/cited-document-retrieval/">Cited document retrieval reference ↗</Link></li>}
      {current !== 'realtime-session-recovery' && <li><Link href="/case-studies/realtime-session-recovery/">Realtime session recovery lab ↗</Link></li>}
      <li><Link href="/case-studies/pos-saas-reporting/">Production POS reporting case study ↗</Link></li>
      <li><Link href="/case-studies/wildlife-detection/">Wildlife detection prototype case study ↗</Link></li>
      <li><Link href="/hire/">Discuss a remote engineering engagement ↗</Link></li>
    </ul>
  </nav>;
}

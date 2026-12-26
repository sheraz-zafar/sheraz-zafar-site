import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { JsonLd } from '@/components/site/json-ld';
import { PageHero } from '@/components/site/page-hero';
import { breadcrumbs, pageMetadata, socialImage } from '@/lib/metadata';
import { personId, websiteId } from '@/lib/profile';
import { siteUrl } from '@/lib/site';
import { tones, type Tone } from '@/lib/tones';
import { cn } from '@/lib/utils';

type CaseMeta = {
  slug: string;
  title: string;
  description: string;
  citation?: string;
  about?: string[];
  genre?: string;
};

// First publication, from the repository history.
const published: Record<string, string> = {
  'logistics-quote-comparison': '2026-12-09',
  'pos-saas-reporting': '2026-12-09',
  'cited-document-retrieval': '2026-12-09',
  'realtime-session-recovery': '2026-12-09',
  'order-inventory-consistency': '2026-11-18',
  'property-valuation-platform': '2026-12-26',
  'live-market-dashboard': '2026-12-26',
  'digital-key-delivery': '2026-12-26',
};
const caseTones: Record<string, Tone> = {
  'logistics-quote-comparison': 'lilac', 'pos-saas-reporting': 'cobalt', 'cited-document-retrieval': 'mint',
  'realtime-session-recovery': 'pink', 'order-inventory-consistency': 'coral',
  'property-valuation-platform': 'mint', 'live-market-dashboard': 'sky', 'digital-key-delivery': 'coral',
};
const modified = '2026-12-26';

const casePath = (slug: string) => `/case-studies/${slug}/`;

export function evidenceCaseMetadata({ slug, title, description }: CaseMeta): Metadata {
  return pageMetadata({ title: `${title} | Sheraz Zafar`, description, path: casePath(slug), type: 'article' });
}

export function EvidenceCase({ meta, status, lead, role, stack, boundary, children }: {
  meta: CaseMeta;
  /** What this is: client delivery, open source, prototype or analysis. */
  status: string;
  lead: string;
  role: string;
  stack: string;
  /** What the page does not prove. */
  boundary: string;
  children: ReactNode;
}) {
  const path = casePath(meta.slug);
  const url = siteUrl + path;
  return <main>
    <JsonLd data={{
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'TechArticle', '@id': url + '#article', url, headline: meta.title,
          description: meta.description, mainEntityOfPage: url, image: socialImage.url, datePublished: published[meta.slug], dateModified: modified, inLanguage: 'en',
          author: { '@type': 'Person', '@id': personId, name: 'Sheraz Zafar', url: siteUrl + '/' },
          isPartOf: { '@id': websiteId },
          ...(meta.citation && { citation: meta.citation }),
          ...(meta.about && { about: meta.about }),
          ...(meta.genre && { genre: meta.genre }),
        },
        breadcrumbs(path, [['Work', '/case-studies/'], [meta.title, path]]),
      ],
    }} />
    <article>
      <PageHero tone={caseTones[meta.slug]} trail={[{ href: '/case-studies/', label: 'Work' }]} current="Case study" title={meta.title}
        lead={<><p>{lead}</p><p className="mt-4 text-base">By <Link href="/about/" rel="author" className="underline underline-offset-4">Sheraz Zafar</Link></p></>}
        aside={<dl className="text-ink space-y-4 self-start bg-white p-7">
          <div><dt className="text-muted-foreground text-sm">What this is</dt><dd className="font-semibold"><mark>{status}</mark></dd></div>
          <div><dt className="text-muted-foreground text-sm">My part</dt><dd>{role}</dd></div>
          <div><dt className="text-muted-foreground text-sm">Built with</dt><dd>{stack}</dd></div>
          <div><dt className="text-muted-foreground text-sm">Limits of this page</dt><dd>{boundary}</dd></div>
        </dl>} />
      <div className="shell py-6 md:py-8">{children}</div>
    </article>
    <section className="bg-sun text-ink">
      <div className="shell flex flex-col items-start gap-6 py-16 md:flex-row md:items-center md:justify-between">
        <div><h2 className="text-3xl">Working on something similar?</h2><p className="mt-3 max-w-[56ch]">Share the workflow, what goes wrong, and what is still uncertain. I’ll reply by email.</p></div>
        <Button asChild className="bg-ink hover:bg-ink/85 h-12 px-6 text-base"><Link href="/hire/#project-inquiry" data-analytics-contact="form">Discuss a project</Link></Button>
      </div>
    </section>
  </main>;
}

export function CaseSection({ id, title, wide = false, children }: { id?: string; title: string; wide?: boolean; children: ReactNode }) {
  return <section id={id} className={wide ? 'border-b py-10 last:border-0 md:py-12' : 'grid gap-x-16 gap-y-5 border-b last:border-0 py-10 md:py-12 lg:grid-cols-[1fr_2fr]'}>
    <h2 className="max-w-2xl text-2xl md:text-3xl">{title}</h2>
    {wide ? <div className="mt-6">{children}</div> : <div className="prose-copy min-w-0">{children}</div>}
  </section>;
}

export function Points({ items }: { items: readonly { title: string; body: string }[] }) {
  return <dl className="space-y-6">{items.map(({ title, body }) => <div key={title}><dt className="text-lg font-semibold">{title}</dt><dd className="mt-1">{body}</dd></div>)}</dl>;
}

export function Architecture({ title, steps }: { title: string; steps: readonly { title: string; detail: string }[] }) {
  return <figure aria-label={title}>
    <svg aria-hidden="true" viewBox={`0 0 320 ${steps.length * 62 - 8}`} width="320" height={steps.length * 62 - 8} className="max-w-full">
      {steps.map((step, i) => <g key={step.title} transform={`translate(0 ${i * 62})`}>
        <rect x="1" y="1" width="318" height="45" rx="4" fill="#f1f4f8" stroke="#12183a"/>
        <text x="16" y="29" fill="currentColor" fontSize="15" fontWeight="600">{step.title}</text>
        {i < steps.length - 1 && <path d="M24 46v13m-4-5 4 5 4-5" stroke="currentColor" fill="none"/>}
      </g>)}
    </svg>
    <ol className="mt-6">{steps.map((step) => <li key={step.title}><strong>{step.title}:</strong> {step.detail}</li>)}</ol>
    <figcaption className="text-muted-foreground mt-4 text-sm">{title}</figcaption>
  </figure>;
}

/** Left-to-right system diagram on wide screens, top-to-bottom on phones. */
export function SystemMap({ caption, stages }: { caption: string; stages: readonly { tone: Tone; name: string; parts: readonly { title: string; detail: string }[] }[] }) {
  return <figure>
    <ol className="grid gap-6 lg:grid-cols-4 lg:gap-4">
      {stages.map(({ tone, name, parts }, i) => <li key={name} className={cn('relative p-5', tones[tone])}>
        <h3 className="text-lg font-semibold">{name}</h3>
        <ul className="mt-4 space-y-3">{parts.map(({ title, detail }) => <li key={title} className="text-ink bg-white p-4"><strong>{title}</strong><p className="mt-1 text-sm">{detail}</p></li>)}</ul>
        {i < stages.length - 1 && <svg aria-hidden="true" viewBox="0 0 24 24" className="text-ink absolute -bottom-6 left-8 z-10 size-6 lg:top-5 lg:-right-5 lg:bottom-auto lg:left-auto lg:-rotate-90"><path d="M12 2v18m-6-6 6 6 6-6" stroke="currentColor" strokeWidth="2.5" fill="none" /></svg>}
      </li>)}
    </ol>
    <figcaption className="text-muted-foreground mt-4 text-sm">{caption}</figcaption>
  </figure>;
}

const cases = [
  ['logistics-quote-comparison', 'Logistics quote comparison'],
  ['pos-saas-reporting', 'Production POS reporting'],
  ['property-valuation-platform', 'Fairmark, property valuation platform'],
  ['live-market-dashboard', 'Tickline, live market dashboard'],
  ['digital-key-delivery', 'Keyshelf, digital key delivery'],
  ['cited-document-retrieval', 'Cited document retrieval reference'],
  ['realtime-session-recovery', 'Realtime session recovery lab'],
  ['order-inventory-consistency', 'Payment and inventory analysis'],
];

export function RelatedCases({ service, serviceName, current }: { service: string; serviceName: string; current: string }) {
  return <CaseSection title="Related work">
    <ul>
      <li><Link href={service}>{serviceName}</Link></li>
      {cases.filter(([slug]) => slug !== current).map(([slug, name]) => <li key={slug}><Link href={casePath(slug)}>{name}</Link></li>)}
      <li><Link href="/hire/">Hire me for a remote role or contract</Link></li>
    </ul>
  </CaseSection>;
}

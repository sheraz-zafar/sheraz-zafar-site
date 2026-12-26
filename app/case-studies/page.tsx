import type { Metadata } from 'next';
import { JsonLd } from '@/components/site/json-ld';
import { PageHero } from '@/components/site/page-hero';
import { WorkList } from '@/components/site/work-list';
import { projects } from '@/lib/content';
import { breadcrumbs, pageMetadata } from '@/lib/metadata';
import { personId, websiteId } from '@/lib/profile';
import { siteUrl } from '@/lib/site';

const title = 'Work and Case Studies: SaaS, AI and Backend | Sheraz Zafar';
const description = 'Case studies by software engineer Sheraz Zafar: logistics quote extraction, POS reporting, cited document retrieval, WebSocket session recovery and more.';
export const metadata: Metadata = pageMetadata({ title, description, path: '/case-studies/' });

export default function CaseStudiesPage() {
  const url = `${siteUrl}/case-studies/`;
  const written = projects.filter((p) => p.href);
  return <main>
    <JsonLd data={{ '@context': 'https://schema.org', '@graph': [
      { '@type': 'CollectionPage', '@id': url, url, name: title, description, about: { '@id': personId }, isPartOf: { '@id': websiteId },
        mainEntity: { '@type': 'ItemList', itemListElement: written.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: p.href!.startsWith('/') ? siteUrl + p.href : p.href })) } },
      breadcrumbs('/case-studies/', [['Work', '/case-studies/']]),
    ] }} />
    <PageHero current="Work" title="Work by Sheraz Zafar"
      lead={<p>Client delivery first, then public code and analysis you can inspect. Client names, data and private plans are left out.</p>} />
    <div className="shell space-y-14 py-12 md:space-y-20 md:py-16">
    <section><h2 className="mb-6">Client and product work</h2>
    <WorkList projects={projects.filter((p) => p.kind === 'delivery')} /></section>
    <section><h2 className="mb-6">Open source, prototypes and analysis</h2>
    <WorkList projects={projects.filter((p) => p.kind === 'public')} /></section>
    </div>
  </main>;
}

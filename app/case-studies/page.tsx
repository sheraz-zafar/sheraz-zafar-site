import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/site/breadcrumb';
import { JsonLd } from '@/components/site/json-ld';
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
  return <main className="shell py-12 md:py-16">
    <JsonLd data={{ '@context': 'https://schema.org', '@graph': [
      { '@type': 'CollectionPage', '@id': url, url, name: title, description, about: { '@id': personId }, isPartOf: { '@id': websiteId },
        mainEntity: { '@type': 'ItemList', itemListElement: written.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: p.href!.startsWith('/') ? siteUrl + p.href : p.href })) } },
      breadcrumbs('/case-studies/', [['Work', '/case-studies/']]),
    ] }} />
    <Breadcrumb current="Work" />
    <h1 className="mt-8 max-w-4xl text-4xl md:text-6xl">Work by Sheraz Zafar</h1>
    <p className="mt-6 max-w-[62ch] text-lg">Client delivery first, then public code and analysis you can inspect. Client names, data and private plans are left out.</p>
    <h2 className="mt-16 mb-6 text-3xl">Client and product work</h2>
    <WorkList projects={projects.filter((p) => p.kind === 'delivery')} />
    <h2 className="mt-16 mb-6 text-3xl">Open source, prototypes and analysis</h2>
    <WorkList projects={projects.filter((p) => p.kind === 'public')} />
  </main>;
}

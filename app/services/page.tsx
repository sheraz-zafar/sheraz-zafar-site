import type { Metadata } from 'next';
import { ServiceGrid } from '@/components/site/service-grid';
import { JsonLd } from '@/components/site/json-ld';
import { PageHero } from '@/components/site/page-hero';
import { breadcrumbs, pageMetadata } from '@/lib/metadata';
import { personId, websiteId } from '@/lib/profile';
import { serviceList } from '@/lib/services';
import { siteUrl } from '@/lib/site';

const title = 'Software Engineering Services: Web, Mobile, AI, Cloud | Sheraz Zafar';
const description = 'Remote engineering services from Sheraz Zafar: web and SaaS, backend, mobile, AI, voice assistants, computer vision, realtime, cloud and production fixes.';
export const metadata: Metadata = pageMetadata({ title, description, path: '/services/' });

export default function ServicesPage() {
  const url = `${siteUrl}/services/`;
  return <main>
    <JsonLd data={{ '@context': 'https://schema.org', '@graph': [
      { '@type': 'CollectionPage', '@id': url, url, name: title, description, about: { '@id': personId }, isPartOf: { '@id': websiteId },
        mainEntity: { '@type': 'ItemList', itemListElement: serviceList.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: siteUrl + s.href })) } },
      breadcrumbs('/services/', [['Services', '/services/']]),
    ] }} />
    <PageHero current="Services" title="Remote software engineering services"
      lead={<p>Nine kinds of work, one engineer. Need two or three together? That’s where I’m most useful, because nothing gets lost between specialists.</p>} />
    <div className="shell py-12 md:py-16"><ServiceGrid heading="h2" /></div>
  </main>;
}

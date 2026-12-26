import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Breadcrumb } from '@/components/site/breadcrumb';
import { JsonLd } from '@/components/site/json-ld';
import { breadcrumbs, pageMetadata } from '@/lib/metadata';
import { personId, websiteId } from '@/lib/profile';
import { serviceList, services, type ServiceKey } from '@/lib/services';
import { siteUrl } from '@/lib/site';

const title = 'Software Engineering Services: SaaS, AI, Reliability | Sheraz Zafar';
const description = 'Remote engineering services from Sheraz Zafar: SaaS product engineering with Next.js and Node.js, AI and RAG integration, and production reliability work.';
export const metadata: Metadata = pageMetadata({ title, description, path: '/services/' });

export default function ServicesPage() {
  const url = `${siteUrl}/services/`;
  return <main className="shell py-12 md:py-16">
    <JsonLd data={{ '@context': 'https://schema.org', '@graph': [
      { '@type': 'CollectionPage', '@id': url, url, name: title, description, about: { '@id': personId }, isPartOf: { '@id': websiteId },
        mainEntity: { '@type': 'ItemList', itemListElement: serviceList.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: siteUrl + s.href })) } },
      breadcrumbs('/services/', [['Services', '/services/']]),
    ] }} />
    <Breadcrumb current="Services" />
    <h1 className="mt-8 max-w-4xl text-4xl md:text-6xl">Remote software engineering services</h1>
    <p className="mt-6 max-w-[62ch] text-lg">Three kinds of work, each scoped before it starts. Not sure which one fits? Describe the problem and I’ll tell you.</p>
    <ul className="mt-14 border-t">
      {serviceList.map(({ name, href, short }) => {
        const item = services[href.split('/')[2] as ServiceKey];
        return <li key={href} className="grid gap-x-16 gap-y-4 border-b py-10 lg:grid-cols-2">
          <div><h2 className="text-3xl"><Link href={href} className="decoration-link decoration-2 underline-offset-4 hover:underline">{name}</Link></h2><p className="mt-3 max-w-[50ch] text-lg">{short}</p></div>
          <div><p>{item.fit}</p><p className="mt-4 text-muted-foreground">You receive: {item.deliverables.map((d) => d.replace(/\.$/, '').replace(/^./, (c) => c.toLowerCase())).join('; ')}.</p></div>
        </li>;
      })}
    </ul>
    <Button asChild className="mt-10 h-12 px-6 text-base"><Link href="/hire/#project-inquiry" data-analytics-contact="form">Describe your project</Link></Button>
  </main>;
}

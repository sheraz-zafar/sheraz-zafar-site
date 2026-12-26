import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { FaqList, faqSchema } from '@/components/site/faq-list';
import { JsonLd } from '@/components/site/json-ld';
import { PageHero } from '@/components/site/page-hero';
import { serviceFaqs } from '@/lib/content';
import { breadcrumbs, pageMetadata } from '@/lib/metadata';
import { personId, profileLinks, profileRole } from '@/lib/profile';
import { serviceList, services, type ServiceKey } from '@/lib/services';
import { siteUrl } from '@/lib/site';
import { tones } from '@/lib/tones';
import { cn } from '@/lib/utils';

export function generateStaticParams() {
  return Object.keys(services).map((service) => ({ service }));
}

type Props = { params: Promise<{ service: string }> };

function find(service: string) {
  return Object.hasOwn(services, service) ? services[service as ServiceKey] : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service } = await params;
  const item = find(service);
  return item ? pageMetadata({ title: item.seoTitle, description: item.seoDescription, path: `/services/${service}/` }) : {};
}

export default async function ServicePage({ params }: Props) {
  const { service } = await params;
  const item = find(service);
  if (!item) notFound();
  const { tone } = serviceList.find((s) => s.key === service)!;
  const path = `/services/${service}/`;
  const url = siteUrl + path;
  const h2 = 'text-2xl md:text-3xl';
  const row = 'grid gap-x-16 gap-y-4 border-b py-10 last:border-0 lg:grid-cols-[1fr_2fr]';

  return <main>
    <JsonLd data={{
      '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#service`, name: item.title,
      serviceType: item.title, description: item.summary, url,
      provider: { '@type': 'Person', '@id': personId, name: 'Sheraz Zafar', jobTitle: profileRole, url: `${siteUrl}/`, sameAs: Object.values(profileLinks) },
      areaServed: 'Worldwide',
    }} />
    <JsonLd data={{ '@context': 'https://schema.org', ...breadcrumbs(path, [['Services', '/services/'], [item.title, path]]) }} />
    <JsonLd data={{ '@context': 'https://schema.org', ...faqSchema(`${url}#questions`, serviceFaqs[service]) }} />
    <PageHero tone={tone} trail={[{ href: '/services/', label: 'Services' }]} current={item.title} title={item.title} lead={<p>{item.summary}</p>}>
      <Button asChild className={cn('mt-8 h-12 px-6 text-base', tone === 'cobalt' || tone === 'teal' ? 'bg-sun text-ink hover:bg-white' : 'bg-ink hover:bg-ink/85')}><Link href="/hire/#project-inquiry" data-analytics-contact="form">Discuss a project</Link></Button>
    </PageHero>
    <div className="shell py-6">
    <section className={row}><h2 className={h2}>How I can help</h2><div className="prose-copy"><p>{item.detail.replace('Sheraz Zafar works', 'I work')}</p><p>{item.expertise}</p></div></section>
    <section className={row}><h2 className={h2}>When this is a fit</h2><div className="prose-copy"><p>{item.fit}</p></div></section>
    <section className={row}><h2 className={h2}>What’s included</h2>
      <div className="grid gap-10 md:grid-cols-2">
        <div className="prose-copy"><h3 className="!mt-0">Typical scope</h3><ul>{item.scope.map((point) => <li key={point}>{point}</li>)}</ul></div>
        <div className="prose-copy"><h3 className="!mt-0">What you receive</h3><ul>{item.deliverables.map((point) => <li key={point}>{point}</li>)}</ul></div>
      </div>
    </section>
    <section className={row}><h2 className={h2}>Good to know</h2><div className="prose-copy"><p>{item.boundary}</p></div></section>
    <section className={row}><h2 className={h2}>Engineering evidence</h2><div className="prose-copy"><p>{item.evidenceNote}</p><ul>{item.evidence.map(({ href, label }) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></div></section>
    <section className={row} id="questions"><h2 className={h2}>Common questions</h2><FaqList faqs={serviceFaqs[service]} /></section>
    <section className={row}><h2 className={h2}>How to start</h2><div className="prose-copy"><p>{item.start}</p><Button asChild className="mt-6 h-12 px-6 text-base"><Link href="/hire/#project-inquiry" data-analytics-contact="form">Tell me about your project</Link></Button></div></section>
    </div>
    <nav aria-label="Other services" className="bg-muted"><div className="shell py-12"><h2 className="text-2xl">I also build</h2><ul className="mt-5 flex flex-wrap gap-3">{serviceList.filter((s) => s.key !== service).map((s) => <li key={s.key}><Link href={s.href} className={cn('inline-block px-4 py-2 font-semibold underline-offset-4 hover:underline', tones[s.tone])}>{s.area}</Link></li>)}</ul></div></nav>
  </main>;
}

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
  const path = `/services/${service}/`;
  const url = siteUrl + path;

  return <main>
    <JsonLd data={{
      '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#service`, name: item.title,
      serviceType: item.title, description: item.summary, url,
      provider: { '@type': 'Person', '@id': personId, name: 'Sheraz Zafar', jobTitle: profileRole, url: `${siteUrl}/`, address: { '@type': 'PostalAddress', addressCountry: 'PK' }, sameAs: Object.values(profileLinks) },
      areaServed: 'Worldwide',
    }} />
    <JsonLd data={{ '@context': 'https://schema.org', ...breadcrumbs(path, [['Services', '/services/'], [item.title, path]]) }} />
    <JsonLd data={{ '@context': 'https://schema.org', ...faqSchema(`${url}#questions`, serviceFaqs[service]) }} />
    <PageHero trail={[{ href: '/services/', label: 'Services' }]} current={item.title} title={item.title} lead={<p>{item.summary}</p>}>
      <Button asChild size="xl" variant="light" className="mt-8"><Link href="/hire/#project-inquiry" data-analytics-contact="form">Discuss a project</Link></Button>
    </PageHero>
    <div className="shell">
    <section className="split"><h2>How I can help</h2><div className="prose-copy"><p>{item.detail.replace('Sheraz Zafar works', 'I work')}</p><p>{item.expertise}</p></div></section>
    <section className="split"><h2>Who you work with</h2><div className="prose-copy"><p>{item.who}</p><p>You can hire me for a <Link href="/hire/">freelance contract</Link> or a <Link href="/hire/full-time/">full-time remote role</Link>. Every role is listed in my <Link href="/about/#experience">work history</Link>.</p></div></section>
    <section className="split"><h2>When this is a fit</h2><div className="prose-copy"><p>{item.fit}</p></div></section>
    <section className="split"><h2>What’s included</h2>
      <div className="grid gap-10 md:grid-cols-2">
        <div className="prose-copy"><h3 className="!mt-0">Typical scope</h3><ul>{item.scope.map((point) => <li key={point}>{point}</li>)}</ul></div>
        <div className="prose-copy"><h3 className="!mt-0">What you receive</h3><ul>{item.deliverables.map((point) => <li key={point}>{point}</li>)}</ul></div>
      </div>
    </section>
    <section className="split"><h2>Good to know</h2><div className="prose-copy"><p>{item.boundary}</p></div></section>
    <section className="split"><h2>Engineering evidence</h2><div className="prose-copy"><p>{item.evidenceNote}</p><ul>{item.evidence.map(({ href, label }) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></div></section>
    <section className="split" id="questions"><h2>Common questions</h2><FaqList faqs={serviceFaqs[service]} /></section>
    <section className="split"><h2>How to start</h2><div className="prose-copy"><p>{item.start}</p><Button asChild size="xl" className="mt-6"><Link href="/hire/#project-inquiry" data-analytics-contact="form">Tell me about your project</Link></Button></div></section>
    </div>
    <nav aria-label="Other services" className="bg-mist border-t"><div className="shell py-12 md:py-14"><h2 className="text-2xl">I also build</h2><ul className="mt-5 flex flex-wrap gap-3">{serviceList.filter((s) => s.key !== service).map((s) => <li key={s.key}><Link href={s.href} className="hover:border-primary hover:text-primary inline-block rounded-md border bg-white px-4 py-2 font-medium transition-colors">{s.area}</Link></li>)}</ul></div></nav>
  </main>;
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { FaqList, faqSchema } from '@/components/site/faq-list';
import { JsonLd } from '@/components/site/json-ld';
import { PageHero } from '@/components/site/page-hero';
import { education, fullTimeFaqs, journey } from '@/lib/content';
import { breadcrumbs, pageMetadata } from '@/lib/metadata';
import { contactEmail, person, personId, profileLinks, websiteId } from '@/lib/profile';
import { siteUrl } from '@/lib/site';
import { tones, type Tone } from '@/lib/tones';
import { cn } from '@/lib/utils';

const title = 'Remote Senior Full-Stack Engineer & Team Lead | Sheraz Zafar';
const description = 'Hiring remotely? Sheraz Zafar is a senior full-stack engineer and team lead with 5+ years across web, backend, AI and realtime, open to full-time roles worldwide.';
export const metadata: Metadata = pageMetadata({ title, description, path: '/hire/full-time/' });

const reasons: { tone: Tone; name: string; body: string }[] = [
  { tone: 'cobalt', name: 'One hire covers the gaps', body: 'Frontend, backend, data, AI and deployment. When a feature crosses teams, I can carry it across.' },
  { tone: 'coral', name: 'Leads and still ships', body: 'I was promoted from senior engineer to team lead, and my work there runs from coordinating delivery to building the interface.' },
  { tone: 'mint', name: 'Already works remotely', body: 'I’ve worked with remote clients since 2021. I write things down, show progress early and say when something is stuck.' },
];

export default function FullTimePage() {
  const url = `${siteUrl}/hire/full-time/`;
  return <main>
    <JsonLd data={{ '@context': 'https://schema.org', '@graph': [
      person,
      { '@type': 'WebPage', '@id': url, url, name: title, description, about: { '@id': personId }, isPartOf: { '@id': websiteId } },
      breadcrumbs('/hire/full-time/', [['Hire Sheraz Zafar', '/hire/'], ['Full-time', '/hire/full-time/']]),
      faqSchema(`${url}#questions`, fullTimeFaqs),
    ] }} />
    <PageHero tone="sun" trail={[{ href: '/hire/', label: 'Hire' }]} current="Full-time" title="Your next senior engineer works remotely"
      lead={<p>I’m Sheraz Zafar, a senior full-stack engineer and team lead with 5+ years in software. I’m open to full-time remote roles with companies in any country.</p>}
      aside={<img src="/assets/sheraz-cutout-640.webp" width="640" height="618" alt="Sheraz Zafar" className="-mb-12 hidden self-end md:-mb-16 lg:block" />}>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild className="bg-ink hover:bg-ink/85 h-12 px-6 text-base"><a href={`mailto:${contactEmail}?subject=${encodeURIComponent('Full-time remote role')}`} data-analytics-contact="email">Email me the role</a></Button>
        <Button asChild variant="outline" className="border-ink hover:bg-white h-12 bg-transparent px-6 text-base shadow-none"><Link href="/about/">See my resume</Link></Button>
      </div>
    </PageHero>
    <ul className="grid lg:grid-cols-3">{reasons.map(({ tone, name, body }) => <li key={name} className={cn('px-5 py-10 md:p-10 lg:py-14', tones[tone])}><h2 className="text-3xl">{name}</h2><p className="mt-3 max-w-[44ch] text-lg">{body}</p></li>)}</ul>
    <div className="shell">
      <section className="grid gap-x-16 gap-y-6 py-16 md:py-20 lg:grid-cols-[1fr_2fr]">
        <div><h2 className="text-3xl md:text-4xl">The short version for your shortlist</h2></div>
        <div>
          <ol>{journey.map(({ dates, company, role, body }) => <li key={company} className="border-b py-5 first:pt-0"><h3 className="text-xl">{role}, {company}</h3><p className="text-muted-foreground">{dates}</p><p className="mt-1 max-w-[62ch]">{body}</p></li>)}</ol>
          <p className="py-5"><strong>{education[0].degree}</strong>, {education[0].school}, {education[0].year}</p>
          <p className="flex flex-wrap gap-x-6 gap-y-2"><Link href="/about/" className="text-link">Full work history, ready to save as PDF</Link><Link href="/expertise/" className="text-link">Languages and tools</Link><a href={profileLinks.linkedin} className="text-link">LinkedIn</a><a href={profileLinks.github} className="text-link">GitHub</a></p>
        </div>
      </section>
      <section id="questions" className="grid gap-x-16 gap-y-6 border-t py-16 md:py-20 lg:grid-cols-[1fr_2fr]"><h2 className="text-3xl md:text-4xl">Hiring questions</h2><FaqList faqs={fullTimeFaqs} /></section>
    </div>
  </main>;
}

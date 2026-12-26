import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { JsonLd } from '@/components/site/json-ld';
import { PageHero } from '@/components/site/page-hero';
import { Portrait } from '@/components/site/portrait';
import { capabilities, education, journey, projects } from '@/lib/content';
import { breadcrumbs, pageMetadata } from '@/lib/metadata';
import { contactEmail, contactPhone, person, personId, profileLinks, profileRole, websiteId } from '@/lib/profile';
import { siteUrl } from '@/lib/site';
import { PrintButton } from './print-button';

const title = 'About Sheraz Zafar: Experience, Skills and Work History';
const description = 'Sheraz Zafar is a senior full-stack engineer and team lead in Pakistan with 5+ years in SaaS, AI and backend systems. Work history, skills, education and contact details.';
export const metadata: Metadata = pageMetadata({ title, description, path: '/about/', type: 'profile' });

const section = 'split print:block print:py-4';

export default function AboutPage() {
  const url = `${siteUrl}/about/`;
  return <main>
    <JsonLd data={{ '@context': 'https://schema.org', '@graph': [
      person,
      { '@type': 'AboutPage', '@id': url, url, name: title, description, mainEntity: { '@id': personId }, isPartOf: { '@id': websiteId } },
      breadcrumbs('/about/', [['About', '/about/']]),
    ] }} />
    <PageHero current="About" title="Sheraz Zafar"
      lead={<><p className="font-semibold">{profileRole}</p><p className="mt-4 text-lg">I’m a senior engineer based in Pakistan with 5+ years building full-stack products, realtime systems and applied AI, now a team lead. I handle work from API and data design through release and production debugging. I’m open to full-time remote roles and contracts worldwide.</p><p className="mt-4 text-base"><a className="underline underline-offset-4" href={`mailto:${contactEmail}`} data-analytics-contact="email">{contactEmail}</a>, <a className="underline underline-offset-4" href={contactPhone.href} data-analytics-contact="phone">{contactPhone.label}</a>, <a className="underline underline-offset-4" href={profileLinks.linkedin}>LinkedIn</a>, <a className="underline underline-offset-4" href={profileLinks.github}>GitHub</a></p></>}
      aside={<Portrait className="md:max-w-sm lg:max-w-none" />}>
      <div className="no-print mt-8 flex flex-wrap gap-3">
        <Button asChild size="xl" variant="light"><Link href="/hire/">Hire me</Link></Button>
        <PrintButton />
      </div>
    </PageHero>
    <div className="shell print:p-0">
    <section className={section} id="experience"><h2>Experience</h2>
      <ol className="space-y-8 print:space-y-3">{journey.map(({ dates, company, role, body, points }) => <li key={company}>
        <h3 className="text-xl">{role}, {company}</h3><p className="text-muted-foreground">{dates}</p><p className="mt-2 max-w-[65ch]">{body}</p>{points.length > 0 && <ul className="mt-3 max-w-[65ch] list-disc space-y-2 pl-5 print:space-y-0.5">{points.map((point) => <li key={point}>{point}</li>)}</ul>}
      </li>)}</ol>
    </section>
    <section className={section} id="skills"><h2>Skills</h2>
      <dl className="space-y-4 print:space-y-1">{capabilities.map(({ name, items }) => <div key={name} className="grid gap-x-8 sm:grid-cols-[12rem_1fr]"><dt className="font-semibold">{name}</dt><dd>{items}</dd></div>)}</dl>
    </section>
    <section className={section} id="education"><h2>Education</h2>
      <ul>{education.map(({ degree, school, year }) => <li key={degree}><h3 className="text-xl">{degree}</h3><p className="text-muted-foreground">{school}, {year}</p></li>)}</ul>
    </section>
    <section className={section} id="selected-work"><h2>Selected work</h2>
      <ul className="space-y-6 print:space-y-2">{projects.filter((p) => p.kind === 'delivery').map((p) => <li key={p.name} className="break-inside-avoid"><h3 className="text-xl">{p.href ? <Link href={p.href} className="hover:text-primary underline-offset-4 hover:underline">{p.name}</Link> : p.name}</h3><p className="mt-1 max-w-[65ch]">{p.summary} {p.contribution}</p></li>)}
        <li className="no-print"><Link href="/case-studies/" className="text-link underline underline-offset-4">All work, including open source</Link></li></ul>
    </section>
    <section className={section} id="approach"><h2>How I work</h2>
      <div className="max-w-[65ch] space-y-4"><p>I like work where the requirements are real, the constraints are visible, and people need the system to be dependable.</p><p>I clarify state, name boundaries, keep failure behavior explicit, and leave enough context for another engineer to maintain the result.</p></div>
    </section>
    </div>
  </main>;
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { JsonLd } from '@/components/site/json-ld';
import { PageHero } from '@/components/site/page-hero';
import { expertise } from '@/lib/content';
import { breadcrumbs, pageMetadata } from '@/lib/metadata';
import { person, personId, websiteId } from '@/lib/profile';
import { siteUrl } from '@/lib/site';

const title = 'Languages, Frameworks and Tools | Sheraz Zafar';
const description = 'The full stack Sheraz Zafar works in: TypeScript, Python, PHP, Go, Rust, Kotlin, React, Next.js, Node.js, Flutter, AI, voice, vision, AWS and more, with proof.';
export const metadata: Metadata = pageMetadata({ title, description, path: '/expertise/' });

export default function ExpertisePage() {
  const url = `${siteUrl}/expertise/`;
  return <main>
    <JsonLd data={{ '@context': 'https://schema.org', '@graph': [
      person,
      { '@type': 'WebPage', '@id': url, url, name: title, description, about: { '@id': personId }, isPartOf: { '@id': websiteId } },
      breadcrumbs('/expertise/', [['Expertise', '/expertise/']]),
    ] }} />
    <PageHero current="Expertise" title="From the browser to the Raspberry Pi"
      lead={<p>Eight programming languages, and the frameworks, databases, clouds and hardware around them. Where my work is described on this site, there’s a link so you can check it.</p>} />
    <div className="shell">{expertise.map(({ group, items }) => (
      <section key={group} className="split">
        <h2>{group}</h2>
        <dl>
          {items.map(({ name, use, seen }) => <div key={name} className="grid gap-x-8 gap-y-1 border-b py-4 first:pt-0 last:border-0 last:pb-0 md:grid-cols-[1.1fr_1.4fr_1fr]">
            <dt className="font-semibold">{name}</dt><dd>{use}</dd>
            <dd>{seen ? <Link href={seen.href} className="text-link">{seen.label}</Link> : <span className="text-muted-foreground">Ask me about it</span>}</dd>
          </div>)}
        </dl>
      </section>
    ))}</div>
    <section className="bg-mist border-t"><div className="shell py-14 md:py-20">
      <h2 className="max-w-3xl">Yours isn’t on the list?</h2>
      <p className="mt-5 max-w-[60ch] text-lg">Languages change, and the problems underneath mostly don’t: state, data, timing and people. Tell me the stack and I’ll tell you how I’d get productive in it.</p>
      <Button asChild size="xl" className="mt-8"><Link href="/hire/#project-inquiry" data-analytics-contact="form">Tell me your stack</Link></Button>
    </div></section>
  </main>;
}

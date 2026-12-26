import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { JsonLd } from '@/components/site/json-ld';
import { PageHero } from '@/components/site/page-hero';
import { expertise } from '@/lib/content';
import { breadcrumbs, pageMetadata } from '@/lib/metadata';
import { person, personId, websiteId } from '@/lib/profile';
import { siteUrl } from '@/lib/site';
import { tones, type Tone } from '@/lib/tones';
import { cn } from '@/lib/utils';

const title = 'Languages, Frameworks and Tools | Sheraz Zafar';
const description = 'The full stack Sheraz Zafar works in: TypeScript, Python, PHP, Go, Rust, Kotlin, React, Next.js, Node.js, Flutter, AI, voice, vision, AWS and more, with proof.';
export const metadata: Metadata = pageMetadata({ title, description, path: '/expertise/' });

const groupTones: Tone[] = ['cobalt', 'coral', 'sun', 'lilac', 'mint', 'sky'];

export default function ExpertisePage() {
  const url = `${siteUrl}/expertise/`;
  return <main>
    <JsonLd data={{ '@context': 'https://schema.org', '@graph': [
      person,
      { '@type': 'WebPage', '@id': url, url, name: title, description, about: { '@id': personId }, isPartOf: { '@id': websiteId } },
      breadcrumbs('/expertise/', [['Expertise', '/expertise/']]),
    ] }} />
    <PageHero tone="ink" current="Expertise" title="From the browser to the Raspberry Pi"
      lead={<p>Eight programming languages, and the frameworks, databases, clouds and hardware around them. Where my work is described on this site, there’s a link so you can check it.</p>} />
    {expertise.map(({ group, items }, i) => (
      <section key={group} className="grid border-b lg:grid-cols-[1fr_2.4fr]">
        <div className={cn('px-5 py-7 md:px-10 lg:py-12 lg:pl-[max(2.5rem,calc((100vw-78rem)/2+2.5rem))]', tones[groupTones[i]])}><h2 className="text-3xl">{group}</h2></div>
        <dl className="px-5 py-4 md:px-10 lg:py-8 lg:pr-[max(2.5rem,calc((100vw-78rem)/2+2.5rem))]">
          {items.map(({ name, use, seen }) => <div key={name} className="grid gap-x-8 gap-y-1 border-b py-4 last:border-0 md:grid-cols-[1.1fr_1.4fr_1fr]">
            <dt className="text-lg font-bold">{name}</dt><dd>{use}</dd>
            <dd>{seen ? <Link href={seen.href} className="text-link">{seen.label}</Link> : <span className="text-muted-foreground">Ask me about it</span>}</dd>
          </div>)}
        </dl>
      </section>
    ))}
    <section className="bg-sun text-ink"><div className="shell py-16 md:py-20">
      <h2 className="max-w-3xl text-3xl md:text-5xl">Yours isn’t on the list?</h2>
      <p className="mt-5 max-w-[60ch] text-lg">Languages change, and the problems underneath mostly don’t: state, data, timing and people. Tell me the stack and I’ll tell you how I’d get productive in it.</p>
      <Button asChild className="bg-ink hover:bg-ink/85 mt-8 h-12 px-6 text-base"><Link href="/hire/#project-inquiry" data-analytics-contact="form">Tell me your stack</Link></Button>
    </div></section>
  </main>;
}

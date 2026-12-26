import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { AskPanel } from '@/components/site/ask-panel';
import { ContactSection } from '@/components/site/contact-section';
import { JsonLd } from '@/components/site/json-ld';
import { WorkList } from '@/components/site/work-list';
import { faqs, journey, projects } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';
import { profileDescription, profileLinks, profileStructuredData, profileTitle } from '@/lib/profile';
import { serviceList } from '@/lib/services';
import { compareFixtureQuotes, formatFixtureUSD, syntheticQuotes } from './case-studies/logistics-quote-comparison/quote-fixture';

export const metadata: Metadata = pageMetadata({ title: profileTitle, description: profileDescription, path: '/', type: 'profile' });

const facts = [
  ['Based in', 'Pakistan'],
  ['Works', 'Remotely, with teams worldwide'],
  ['Experience', '5+ years in software'],
  ['Core stack', 'Next.js, React, TypeScript, Node.js, PostgreSQL, Python'],
];

const featured = ['Logistics quote comparison', 'Realtime session recovery'];

export default function Home() {
  const totals = compareFixtureQuotes(syntheticQuotes);
  const rest = projects.filter(({ name }) => !featured.includes(name));

  return <main id="top">
    <JsonLd data={profileStructuredData} />

    <section className="hero shell grid gap-10 pt-10 pb-16 md:pt-14 lg:grid-cols-[1.35fr_1fr] lg:gap-16 lg:pb-20">
      <div className="flex flex-col">
        <h1 className="text-[2.35rem] sm:text-5xl xl:text-[4.1rem]">Independent Senior Software &amp; Systems Engineer for Remote Contracts.</h1>
        <p className="mt-6 text-xl font-medium md:text-2xl">I design workflows. I build the systems behind them.</p>
        <p className="mt-4 max-w-[60ch]">I’m Sheraz Zafar. I build and maintain production SaaS with Next.js and Node.js, and help teams with backend architecture and AI integration. I take on selected remote contracts, subject to availability and time-zone fit.</p>
        <div className="mt-8 flex flex-wrap gap-3 lg:mb-10">
          <Button asChild className="h-12 px-6 text-base"><Link href="/hire/">Hire me for remote contract work</Link></Button>
          <Button asChild variant="outline" className="border-foreground h-12 px-6 text-base shadow-none"><a href="#case-studies">See the work</a></Button>
        </div>
        <dl className="mt-10 grid gap-x-8 gap-y-4 border-t pt-6 sm:grid-cols-2 lg:mt-auto">
          {facts.map(([term, detail]) => <div key={term}><dt className="text-muted-foreground text-sm">{term}</dt><dd className="font-medium">{detail}</dd></div>)}
        </dl>
      </div>
      <picture className="relative order-first aspect-square overflow-hidden sm:aspect-[4/3] lg:order-none lg:aspect-auto lg:min-h-[36rem]">
        <source media="(max-width: 680px)" srcSet="/assets/sheraz-portrait-720.webp" type="image/webp" />
        <Image src="/assets/sheraz-portrait-960.webp" alt="Sheraz Zafar, senior software and systems engineer" fill fetchPriority="high" loading="eager" sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover object-[50%_20%]" />
      </picture>
    </section>

    <AskPanel />

    <section className="shell py-20 md:py-28" id="case-studies" aria-labelledby="work-heading">
      <h2 id="work-heading" className="max-w-3xl text-4xl md:text-[3.25rem]">Client work and code you can run yourself</h2>
      <p className="mt-5 max-w-[62ch]">Every project says what it is: delivered client work, open source, prototype or analysis. Client names stay private.</p>

      <article className="mt-14 grid items-center gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div>
          <h3 className="text-2xl md:text-3xl"><Link href="/case-studies/logistics-quote-comparison/" className="decoration-link decoration-2 underline-offset-4 hover:underline">The cheapest quote was missing a fee</Link></h3>
          <p className="mt-4">A logistics client compared quotes that arrived as PDFs and spreadsheets. I built the extraction and the comparison rules. When a charge is missing, the quote goes to a person instead of winning on price.</p>
          <p className="text-muted-foreground mt-4">Client delivery, anonymized. The figures here are fictional.</p>
        </div>
        <div className="bg-muted min-w-0 p-5 md:p-8">
          <Table className="text-base">
            <TableCaption className="text-left">Fictional quotes for one shipment, in USD</TableCaption>
            <TableHeader><TableRow><TableHead scope="col">Quote</TableHead><TableHead scope="col" className="text-right">Freight</TableHead><TableHead scope="col" className="text-right">Surcharge</TableHead><TableHead scope="col" className="text-right">Total</TableHead></TableRow></TableHeader>
            <TableBody>{syntheticQuotes.map((quote, i) => {
              const { total } = totals[i];
              return <TableRow key={quote.supplier} className="tabular-nums">
                <TableHead scope="row">{quote.supplier}</TableHead>
                <TableCell className="py-3 text-right">{formatFixtureUSD(quote.freight)}</TableCell>
                <TableCell className="py-3 text-right">{quote.surcharge === null ? 'Missing' : formatFixtureUSD(quote.surcharge)}</TableCell>
                <TableCell className="py-3 text-right font-semibold">{total === null ? <mark>Needs review</mark> : formatFixtureUSD(total)}</TableCell>
              </TableRow>;
            })}</TableBody>
          </Table>
        </div>
      </article>

      <article className="mt-16 grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <dl className="bg-muted order-last grid gap-px p-5 md:p-8 lg:order-first">
          {[['Socket', 'Connected', false], ['Token', 'Refreshed', false], ['Session', 'Waiting for the server to accept it', true], ['Show the user', 'Reconnecting, not “live”', false]].map(([term, state, pending]) => (
            <div key={String(term)} className="flex flex-wrap justify-between gap-x-6 border-b py-3 last:border-0"><dt className="text-muted-foreground">{term}</dt><dd className="font-semibold">{pending ? <mark>{state}</mark> : state}</dd></div>
          ))}
        </dl>
        <div>
          <h3 className="text-2xl md:text-3xl"><Link href="/case-studies/realtime-session-recovery/" className="decoration-link decoration-2 underline-offset-4 hover:underline">Connected, but signed out</Link></h3>
          <p className="mt-4">A WebSocket can reopen while the session behind it is dead. This lab shows how a client refreshes the token, reconnects, and only says “connected” once the current session is accepted.</p>
          <p className="text-muted-foreground mt-4">Open-source simulation with tests. Not a customer deployment.</p>
        </div>
      </article>

      <h3 className="mt-20 mb-6 text-2xl">More work</h3>
      <WorkList projects={rest} heading="h4" />
    </section>

    <section className="border-t" id="services" aria-labelledby="services-heading">
      <div className="shell grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div>
          <h2 id="services-heading" className="text-4xl md:text-[2.75rem]">What you can hire me for</h2>
          <p className="mt-5">Start with a paid technical discovery, one scoped feature, or a focused production investigation. We agree on scope, communication and handover before I begin.</p>
          <p className="mt-5"><Link href="/hire/" className="text-link underline underline-offset-4">How hiring me works</Link></p>
        </div>
        <ul>
          {serviceList.map(({ name, href, short }) => (
            <li key={href} className="border-b py-7 first:pt-0 last:border-0">
              <h3 className="text-2xl"><Link href={href} className="decoration-link decoration-2 underline-offset-4 hover:underline">{name}</Link></h3>
              <p className="mt-2 max-w-[60ch]">{short}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="bg-primary text-primary-foreground" id="journey" aria-labelledby="journey-heading">
      <div className="shell grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr] lg:gap-20" id="profile">
        <div>
          <h2 id="journey-heading" className="text-4xl md:text-[2.75rem]">About Sheraz Zafar</h2>
          <p className="mt-5 text-white/85">I started in full-stack product work and moved toward the places where product decisions and system behavior meet. I like clear state, honest failure messages, and code the next engineer can maintain.</p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/about/" className="underline underline-offset-4">Full profile and skills</Link></li>
            <li><a href={profileLinks.linkedin} className="underline underline-offset-4">LinkedIn</a></li>
            <li><a href={profileLinks.github} className="underline underline-offset-4">GitHub</a></li>
            <li><a href={profileLinks.fiverr} className="underline underline-offset-4">Fiverr reviews</a></li>
          </ul>
        </div>
        <ol>
          {journey.map(({ dates, company, role, body }) => (
            <li key={company} className="grid gap-x-8 gap-y-1 border-b border-white/25 py-6 first:pt-0 last:border-0 sm:grid-cols-[9rem_1fr]">
              <p className="text-white/75">{dates}</p>
              <div><h3 className="text-xl">{role}, {company}</h3><p className="mt-2 text-white/85">{body}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="shell grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr] lg:gap-20" id="questions" aria-labelledby="questions-heading">
      <h2 id="questions-heading" className="text-4xl md:text-[2.75rem]">Questions people ask before hiring</h2>
      <div className="border-t">
        {faqs.map(({ q, a, links }) => (
          <details key={q} className="group border-b">
            <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">{q}<span aria-hidden="true" className="text-muted-foreground text-2xl leading-none font-normal group-open:rotate-45">+</span></summary>
            <div className="max-w-[65ch] pb-6">
              <p>{a}</p>
              {links && <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1">{links.map(({ href, label }) => <Link key={href} href={href} className="text-link underline underline-offset-4">{label}</Link>)}</p>}
            </div>
          </details>
        ))}
      </div>
    </section>

    <ContactSection id="contact" source="home" title="Tell me what’s hard right now" intro="A few sentences about the product and the problem are enough. I’ll reply by email to discuss fit and next steps." />
  </main>;
}

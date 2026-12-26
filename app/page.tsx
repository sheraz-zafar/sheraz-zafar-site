import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { AskPanel } from '@/components/site/ask-panel';
import { ContactSection } from '@/components/site/contact-section';
import { FaqList } from '@/components/site/faq-list';
import { JsonLd } from '@/components/site/json-ld';
import { Portrait } from '@/components/site/portrait';
import { ServiceGrid } from '@/components/site/service-grid';
import { WorkList } from '@/components/site/work-list';
import { faqs, journey, projects, trackRecord } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';
import { profileDescription, profileLinks, profileStructuredData, profileTitle } from '@/lib/profile';
import { compareFixtureQuotes, formatFixtureUSD, syntheticQuotes } from './case-studies/logistics-quote-comparison/quote-fixture';

export const metadata: Metadata = pageMetadata({ title: profileTitle, description: profileDescription, path: '/', type: 'profile' });

// Short facts a recruiter looks for first; each one is backed up further down.
const glance = [
  ['Experience', '5+ years in software'],
  ['Current role', 'Team Lead, on contract'],
  ['Fiverr record', '52 orders, 11 repeat clients'],
  ['Works from', 'Pakistan, remote worldwide'],
];

const featured = ['Logistics quote comparison', 'Realtime session recovery'];

export default function Home() {
  const totals = compareFixtureQuotes(syntheticQuotes);
  const rest = projects.filter(({ name }) => !featured.includes(name));

  return <main id="top">
    <JsonLd data={profileStructuredData} />

    <section className="hero on-navy">
      <div className="shell grid items-center gap-10 py-10 md:py-14 md:grid-cols-[1.2fr_1fr] lg:gap-16 lg:py-16">
        <div className="hero-in max-md:order-last">
          <h1 className="text-[1.75rem] leading-tight md:text-[1.75rem] lg:text-4xl"><span className="mb-4 block text-5xl leading-none sm:text-6xl md:text-5xl lg:text-6xl xl:text-7xl">Sheraz Zafar. </span>One engineer for the whole system.</h1>
          <p className="mt-6 max-w-[52ch] text-lg text-white/90 md:text-xl">Web, mobile, backend, AI, voice, vision and cloud. You bring the problem, I build all of it.</p>
          <p className="mt-4 max-w-[58ch] text-white/90">Senior full-stack and systems engineer, now a team lead. 5+ years in software. Based in Pakistan, open to remote work anywhere in the world.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="xl" variant="light"><Link href="/hire/full-time/">Hire me full-time</Link></Button>
            <Button asChild size="xl" variant="outline-light"><Link href="/hire/#project-inquiry" data-analytics-contact="form">Start a contract</Link></Button>
          </div>
        </div>
        <Portrait priority />
      </div>
    </section>

    <section aria-label="Sheraz Zafar at a glance" className="border-b">
      <dl data-reveal-items className="shell grid grid-cols-2 gap-x-6 gap-y-6 py-8 md:gap-x-10 lg:grid-cols-4">
        {glance.map(([term, detail]) => <div key={term}><dt className="text-muted-foreground text-[0.9375rem]">{term}</dt><dd className="mt-1 font-semibold">{detail}</dd></div>)}
      </dl>
    </section>

    <section id="services" aria-labelledby="services-heading" className="shell py-16 md:py-24">
      <h2 data-reveal id="services-heading">What do you need built?</h2>
      <p data-reveal className="mt-4 mb-10 max-w-[62ch] text-lg">Most projects need four specialists or one person who can see the whole thing. Pick the part that hurts.</p>
      <ServiceGrid />
    </section>

    <section aria-labelledby="work-heading" className="bg-mist border-y" id="case-studies"><div className="shell py-16 md:py-24">
      <h2 data-reveal id="work-heading">Proof, not promises</h2>
      <p data-reveal className="mt-4 max-w-[62ch] text-lg">Every project says what it is: delivered client work, open source, prototype or analysis. Client names stay private.</p>

      <article data-reveal className="mt-12 grid items-center gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div>
          <h3 className="text-2xl"><Link href="/case-studies/logistics-quote-comparison/" className="hover:text-primary underline-offset-4 transition-colors hover:underline">The cheapest quote was missing a fee</Link></h3>
          <p className="mt-4">A logistics client compared quotes that arrived as PDFs and spreadsheets. I built the extraction and the comparison rules. When a charge is missing, the quote goes to a person instead of winning on price.</p>
          <p className="text-muted-foreground mt-4">Client delivery, anonymized. The figures here are fictional.</p>
        </div>
        <div className="min-w-0 rounded-lg border bg-white p-4 md:p-8">
          <Table className="text-sm sm:text-base [&_td]:px-1.5 [&_th]:px-1.5 sm:[&_td]:px-2 sm:[&_th]:px-2">
            <TableCaption className="text-left">Fictional quotes for one shipment, in USD</TableCaption>
            <TableHeader><TableRow><TableHead scope="col">Quote</TableHead><TableHead scope="col" className="text-right">Freight</TableHead><TableHead scope="col" className="text-right">Surcharge</TableHead><TableHead scope="col" className="text-right">Total</TableHead></TableRow></TableHeader>
            <TableBody>{syntheticQuotes.map((quote, i) => {
              const { total } = totals[i];
              return <TableRow key={quote.supplier} className="tabular-nums">
                <TableHead scope="row">{quote.supplier}</TableHead>
                <TableCell className="py-3 text-right">{formatFixtureUSD(quote.freight)}</TableCell>
                <TableCell className="py-3 text-right">{quote.surcharge === null ? 'Missing' : formatFixtureUSD(quote.surcharge)}</TableCell>
                <TableCell className="py-3 text-right font-semibold whitespace-normal">{total === null ? <mark>Needs review</mark> : formatFixtureUSD(total)}</TableCell>
              </TableRow>;
            })}</TableBody>
          </Table>
        </div>
      </article>

      <article data-reveal className="mt-16 grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <dl className="order-last rounded-lg border bg-white px-6 py-4 md:px-8 md:py-6 lg:order-first">
          {[['Socket', 'Connected', false], ['Token', 'Refreshed', false], ['Session', 'Waiting for the server to accept it', true], ['Show the user', 'Reconnecting, not “live”', false]].map(([term, state, pending]) => (
            <div key={String(term)} className="flex flex-wrap justify-between gap-x-6 border-b py-4 last:border-0"><dt>{term}</dt><dd className="font-semibold">{pending ? <mark>{state}</mark> : state}</dd></div>
          ))}
        </dl>
        <div>
          <h3 className="text-2xl"><Link href="/case-studies/realtime-session-recovery/" className="hover:text-primary underline-offset-4 transition-colors hover:underline">Connected, but signed out</Link></h3>
          <p className="mt-4">A WebSocket can reopen while the session behind it is dead. This lab shows how a client refreshes the token, reconnects, and only says “connected” once the current session is accepted.</p>
          <p className="text-muted-foreground mt-4">Open-source simulation with tests. Not a customer deployment.</p>
        </div>
      </article>

      <h3 className="mt-16 mb-6 text-2xl">More work</h3>
      <WorkList projects={rest.slice(0, 5)} heading="h4" />
      <Button asChild size="xl" className="mt-8"><Link href="/case-studies/">See all {projects.length} projects</Link></Button>
    </div></section>

    <section data-reveal-items className="shell grid gap-6 py-16 md:grid-cols-2 md:py-24" aria-label="Ways to hire Sheraz">
      <div className="bg-primary rounded-lg p-7 text-white md:p-10 lg:p-12">
        <h2>Hiring for your team?</h2>
        <p className="mt-4 max-w-[46ch] text-lg">I’m open to full-time remote roles as a senior engineer or team lead. My work history, skills and education are ready for your shortlist.</p>
        <Button asChild size="xl" variant="light" className="mt-8"><Link href="/hire/full-time/">See why I’d fit</Link></Button>
        <p className="mt-5"><a href={profileLinks.linkedin} className="underline underline-offset-4">LinkedIn profile</a></p>
      </div>
      <div className="bg-secondary rounded-lg p-7 md:p-10 lg:p-12">
        <h2>Need something shipped?</h2>
        <p className="mt-4 max-w-[46ch] text-lg">Tell me what’s stuck or missing. I’ll reply by email with whether I fit, what I’d do first and what I need from you.</p>
        <Button asChild size="xl" className="mt-8"><Link href="/hire/">See how contracts work</Link></Button>
        <p className="mt-8 max-w-[36ch] font-semibold">{trackRecord}</p>
        <p className="mt-2"><a href={profileLinks.fiverr} className="underline underline-offset-4">Client reviews on Fiverr</a></p>
      </div>
    </section>

    <AskPanel />

    <section id="journey" aria-labelledby="journey-heading">
      <div className="shell grid gap-10 py-16 md:py-24 lg:grid-cols-[1fr_1.7fr] lg:gap-20" id="profile">
        <div>
          <h2 id="journey-heading">About Sheraz Zafar</h2>
          <p className="mt-4">I started in full-stack product work and moved toward the places where product decisions and system behavior meet. I like clear state, honest failure messages, and code the next engineer can maintain.</p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/about/" className="text-link underline underline-offset-4">Full profile and skills</Link></li>
            <li><a href={profileLinks.linkedin} className="text-link underline underline-offset-4">LinkedIn</a></li>
            <li><a href={profileLinks.github} className="text-link underline underline-offset-4">GitHub</a></li>
            <li><a href={profileLinks.fiverr} className="text-link underline underline-offset-4">Fiverr reviews</a></li>
          </ul>
        </div>
        <ol data-reveal-items>
          {journey.map(({ dates, company, role, body }) => (
            <li key={company} className="grid gap-x-8 gap-y-1 border-b py-6 first:pt-0 last:border-0 sm:grid-cols-[9rem_1fr]">
              <p className="text-muted-foreground">{dates}</p>
              <div><h3 className="text-xl">{role}, {company}</h3><p className="mt-1">{body}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="border-t" id="questions" aria-labelledby="questions-heading">
      <div className="shell grid gap-10 py-16 md:py-24 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
      <h2 id="questions-heading">Questions people ask before hiring</h2>
      <FaqList faqs={faqs} />
      </div>
    </section>

    <ContactSection id="contact" source="home" title="Tell me what’s hard right now" intro="A few sentences about the role or the project are enough. I’ll reply by email to discuss fit and next steps." />
  </main>;
}

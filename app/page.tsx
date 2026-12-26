import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { AskPanel } from '@/components/site/ask-panel';
import { CapabilityMural } from '@/components/site/capability-mural';
import { ContactSection } from '@/components/site/contact-section';
import { FaqList } from '@/components/site/faq-list';
import { JsonLd } from '@/components/site/json-ld';
import { WorkList } from '@/components/site/work-list';
import { faqs, journey, projects, trackRecord } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';
import { profileDescription, profileLinks, profileStructuredData, profileTitle } from '@/lib/profile';
import { compareFixtureQuotes, formatFixtureUSD, syntheticQuotes } from './case-studies/logistics-quote-comparison/quote-fixture';

export const metadata: Metadata = pageMetadata({ title: profileTitle, description: profileDescription, path: '/', type: 'profile' });

const featured = ['Logistics quote comparison', 'Realtime session recovery'];

export default function Home() {
  const totals = compareFixtureQuotes(syntheticQuotes);
  const rest = projects.filter(({ name }) => !featured.includes(name));

  return <main id="top">
    <JsonLd data={profileStructuredData} />

    <section className="hero bg-sun text-ink overflow-hidden">
      <div className="shell grid lg:grid-cols-[1.05fr_1fr] lg:gap-2">
        <div className="relative z-10 pt-10 pb-8 md:pt-14 lg:pt-16 lg:pb-16">
          <h1 className="text-[2.75rem] leading-[0.96] font-extrabold sm:text-6xl md:text-7xl lg:text-6xl xl:text-[4.9rem]"><span className="block">Sheraz Zafar. </span>One engineer for the whole system.</h1>
          <p className="mt-6 max-w-[36ch] text-xl font-semibold text-balance md:text-2xl">Web, mobile, backend, AI, voice, vision and cloud. You bring the problem, I build all of it.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="bg-ink hover:bg-ink/85 h-14 px-7 text-lg"><Link href="/hire/full-time/">Hire me full-time</Link></Button>
            <Button asChild variant="outline" className="border-ink hover:bg-white h-14 border-2 bg-transparent px-7 text-lg shadow-none"><Link href="/hire/#project-inquiry" data-analytics-contact="form">Start a contract</Link></Button>
          </div>
          <p className="mt-6 max-w-[46ch]">Senior full-stack and systems engineer, now a team lead. 5+ years in software. Based in Pakistan, open to remote work anywhere in the world.</p>
        </div>
        <img src="/assets/sheraz-cutout-1100.webp" srcSet="/assets/sheraz-cutout-640.webp 640w, /assets/sheraz-cutout-1100.webp 1100w" sizes="(max-width: 1024px) 90vw, 46vw" width="1100" height="1062" alt="Sheraz Zafar, senior full-stack and systems engineer" fetchPriority="high" className="mx-auto w-full max-w-md self-end sm:max-w-lg lg:max-w-none lg:origin-bottom lg:scale-[1.12]" />
      </div>
    </section>

    <section id="services" aria-labelledby="services-heading">
      <div className="shell py-14 md:py-20">
        <h2 id="services-heading" className="max-w-4xl text-4xl md:text-6xl">What do you need built?</h2>
        <p className="mt-5 max-w-[58ch] text-lg">Most projects need four specialists or one person who can see the whole thing. Pick the part that hurts.</p>
      </div>
      <CapabilityMural />
    </section>

    <section aria-labelledby="work-heading" className="shell py-20 md:py-28" id="case-studies">
      <h2 id="work-heading" className="max-w-3xl text-4xl md:text-6xl">Proof, not promises</h2>
      <p className="mt-5 max-w-[62ch]">Every project says what it is: delivered client work, open source, prototype or analysis. Client names stay private.</p>

      <article className="mt-14 grid items-center gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div>
          <h3 className="text-2xl md:text-3xl"><Link href="/case-studies/logistics-quote-comparison/" className="decoration-link decoration-2 underline-offset-4 hover:underline">The cheapest quote was missing a fee</Link></h3>
          <p className="mt-4">A logistics client compared quotes that arrived as PDFs and spreadsheets. I built the extraction and the comparison rules. When a charge is missing, the quote goes to a person instead of winning on price.</p>
          <p className="text-muted-foreground mt-4">Client delivery, anonymized. The figures here are fictional.</p>
        </div>
        <div className="bg-lilac min-w-0 p-4 md:p-8"><div className="bg-white p-4 md:p-6">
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
        </div></div>
      </article>

      <article className="mt-16 grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <dl className="bg-pink order-last grid gap-px p-6 md:p-10 lg:order-first">
          {[['Socket', 'Connected', false], ['Token', 'Refreshed', false], ['Session', 'Waiting for the server to accept it', true], ['Show the user', 'Reconnecting, not “live”', false]].map(([term, state, pending]) => (
            <div key={String(term)} className="flex flex-wrap justify-between gap-x-6 border-ink/20 border-b py-3 last:border-0"><dt>{term}</dt><dd className="font-semibold">{pending ? <mark>{state}</mark> : state}</dd></div>
          ))}
        </dl>
        <div>
          <h3 className="text-2xl md:text-3xl"><Link href="/case-studies/realtime-session-recovery/" className="decoration-link decoration-2 underline-offset-4 hover:underline">Connected, but signed out</Link></h3>
          <p className="mt-4">A WebSocket can reopen while the session behind it is dead. This lab shows how a client refreshes the token, reconnects, and only says “connected” once the current session is accepted.</p>
          <p className="text-muted-foreground mt-4">Open-source simulation with tests. Not a customer deployment.</p>
        </div>
      </article>

      <h3 className="mt-20 mb-6 text-2xl">More work</h3>
      <WorkList projects={rest.slice(0, 5)} heading="h4" />
      <Button asChild className="mt-8 h-12 px-6 text-base"><Link href="/case-studies/">See all {projects.length} projects</Link></Button>
    </section>

    <section className="grid md:grid-cols-2" aria-label="Ways to hire Sheraz">
      <div className="bg-mint text-ink px-5 py-14 md:px-10 md:py-20 xl:pl-[max(2.5rem,calc((100vw-78rem)/2+2.5rem))]">
        <h2 className="text-4xl md:text-5xl">Hiring for your team?</h2>
        <p className="mt-5 max-w-[44ch] text-lg">I’m open to full-time remote roles as a senior engineer or team lead. My work history, skills and education are ready for your shortlist.</p>
        <Button asChild className="bg-ink hover:bg-ink/85 mt-8 h-12 px-6 text-base"><Link href="/hire/full-time/">See why I’d fit</Link></Button>
        <p className="mt-5"><a href={profileLinks.linkedin} className="underline underline-offset-4">LinkedIn profile</a></p>
      </div>
      <div className="bg-coral text-ink px-5 py-14 md:px-10 md:py-20 xl:pr-[max(2.5rem,calc((100vw-78rem)/2+2.5rem))]">
        <h2 className="text-4xl md:text-5xl">Need something shipped?</h2>
        <p className="mt-5 max-w-[44ch] text-lg">Tell me what’s stuck or missing. I’ll reply by email with whether I fit, what I’d do first and what I need from you.</p>
        <Button asChild className="bg-ink hover:bg-ink/85 mt-8 h-12 px-6 text-base"><Link href="/hire/">See how contracts work</Link></Button>
        <p className="mt-8 max-w-[34ch] text-lg font-semibold">{trackRecord}</p>
        <p className="mt-2"><a href={profileLinks.fiverr} className="underline underline-offset-4">Client reviews on Fiverr</a></p>
      </div>
    </section>

    <AskPanel />

    <section className="bg-ink text-white" id="journey" aria-labelledby="journey-heading">
      <div className="shell grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr] lg:gap-20" id="profile">
        <div>
          <h2 id="journey-heading" className="text-sun text-4xl md:text-[2.75rem]">About Sheraz Zafar</h2>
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
      <FaqList faqs={faqs} />
    </section>

    <ContactSection id="contact" source="home" title="Tell me what’s hard right now" intro="A few sentences about the role or the project are enough. I’ll reply by email to discuss fit and next steps." />
  </main>;
}

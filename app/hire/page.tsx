import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ContactSection } from '@/components/site/contact-section';
import { FaqList, faqSchema } from '@/components/site/faq-list';
import { JsonLd } from '@/components/site/json-ld';
import { PageHero } from '@/components/site/page-hero';
import { hireFaqs, trackRecord } from '@/lib/content';
import { breadcrumbs, pageMetadata } from '@/lib/metadata';
import { person, personId, profileLinks, websiteId } from '@/lib/profile';
import { siteUrl } from '@/lib/site';

const title = 'Hire a Senior Full-Stack Engineer, Remote | Sheraz Zafar';
const hireUrl = `${siteUrl}/hire/`;
const description = 'Hire Sheraz Zafar for a full-time remote job or a contract: Next.js and Node.js, backend systems and applied AI. Team lead, 5+ years, available worldwide.';

export const metadata: Metadata = pageMetadata({ title, description, path: '/hire/' });

const facts = [
  ['Role', 'Senior full-stack and systems engineer, currently Team Lead'],
  ['Location', 'Pakistan, working remotely worldwide'],
  ['Available for', 'Full-time remote jobs, and contracts for discovery, features, investigations or ongoing work'],
  ['Experience', '5+ years in software engineering'],
  ['Freelance record', trackRecord],
  ['Education', 'BS Computer Science, Preston University, 2020'],
  ['Main stack', 'Next.js, React, TypeScript, Node.js, PostgreSQL'],
  ['Also', 'Python, PHP, Go, Rust, Kotlin, Flutter, AI, voice, vision, AWS, Azure'],
];

const steps = [
  ['You send a short brief', 'The problem, your current stack, and what a useful first result would look like. Leave out credentials and private customer data.'],
  ['I reply by email', 'We check fit, availability and time-zone overlap, and I ask about anything unclear.'],
  ['We agree the first slice', 'Paid discovery if the problem is uncertain, or a scoped piece of work with acceptance checks if it isn’t.'],
  ['I build it and hand it over', 'You get the agreed changes, validation notes, open risks and next steps.'],
];

export default function HirePage() {
  return (
    <main>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'WebPage', '@id': hireUrl, url: hireUrl, name: title, description,
            about: { '@id': personId }, isPartOf: { '@id': websiteId },
            breadcrumb: { '@id': `${hireUrl}#breadcrumbs` }, mainEntity: { '@id': `${hireUrl}#service` } },
          breadcrumbs('/hire/', [['Hire Sheraz Zafar', '/hire/']]),
          person,
          faqSchema(`${hireUrl}#questions`, hireFaqs),
          { '@type': 'Service', '@id': `${hireUrl}#service`, url: hireUrl,
            name: 'Full-stack and systems engineering', provider: { '@id': personId },
            serviceType: ['SaaS product development', 'Backend architecture and integrations', 'Applied AI integration', 'Production reliability'],
            areaServed: 'Worldwide', description },
        ],
      }} />
      <PageHero tone="sun" current="Hire Sheraz Zafar"
        title={<>Hire a Senior <span className="whitespace-nowrap">Full-Stack</span> Engineer, Full-Time or Contract.</>}
        lead={<><p className="font-semibold">Build the next feature. Keep the rest working.</p><p className="mt-4 text-lg">I’m Sheraz Zafar, a senior full-stack and systems engineer based in Pakistan. You can hire me for a full-time remote job or a remote contract, wherever your company is.</p></>}
        aside={<dl className="self-start bg-white p-7 md:p-8">
            {facts.map(([term, detail]) => <div key={term} className="border-b py-3 first:pt-0 last:border-0 last:pb-0"><dt className="text-muted-foreground text-sm">{term}</dt><dd className="font-medium">{detail}</dd></div>)}
          </dl>}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild className="bg-ink hover:bg-ink/85 h-12 px-6 text-base"><a href="#project-inquiry" data-analytics-contact="form">Send a role or project brief</a></Button>
          <Button asChild variant="outline" className="border-ink hover:bg-white h-12 bg-transparent px-6 text-base shadow-none"><Link href="/hire/full-time/">I’m hiring full-time</Link></Button>
        </div>
      </PageHero>
      <div className="shell pb-16 md:pb-20">
        <section className="grid gap-x-16 gap-y-6 pt-16 lg:grid-cols-[1fr_2fr]">
          <h2 className="text-3xl">Where I can help</h2>
          <div className="prose-copy"><ul>
            <li><strong>Ship a feature:</strong> reporting, customer workflows, permissions, or document automation. We agree on a first slice and acceptance checks before building.</li>
            <li><strong>Ongoing SaaS maintenance:</strong> diagnose production bugs, fix fragile integrations, add regression coverage, and leave clear handover notes.</li>
            <li><strong>Add AI to an existing product:</strong> document extraction, cited retrieval (RAG), or voice workflows, with checks for what the system should do when it cannot give a reliable answer.</li>
            <li><strong>Scope an uncertain problem:</strong> start with paid technical discovery and get a workflow map, the main risks, and a proposed first implementation.</li>
          </ul><p><Link href="/services/">Read what each service includes</Link></p></div>
        </section>

        <section className="mt-16 grid gap-x-16 gap-y-6 border-t pt-10 lg:grid-cols-[1fr_2fr]">
          <h2 className="text-3xl">How a contract works</h2>
          <ol className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {steps.map(([name, body], i) => <li key={name}><h3 className="text-xl">{i + 1}. {name}</h3><p className="mt-2">{body}</p></li>)}
          </ol>
        </section>

        <section className="mt-16 grid gap-x-16 gap-y-6 border-t pt-10 lg:grid-cols-[1fr_2fr]">
          <h2 className="text-3xl">Check my work first</h2>
          <div className="prose-copy"><ul>
            <li><Link href="/case-studies/pos-saas-reporting/">Multi-location POS reporting</Link>: I owned the frontend for seven production reporting screens.</li>
            <li><Link href="/case-studies/logistics-quote-comparison/">Logistics quote comparison</Link>: I built the extraction and deterministic comparison features. The public example uses fictional quotes.</li>
            <li><Link href="/case-studies/cited-document-retrieval/">Document retrieval with citations</Link>: a public reference that cites its source or abstains.</li>
            <li><a href="https://github.com/sheraz-zafar/saas-reliability-reference">SaaS Reliability Reference on GitHub</a>: a synthetic Next.js and PostgreSQL workspace for checking tenant boundaries, roles and job recovery. It is not a commercial deployment.</li>
          </ul>
          <p>For everything else, see <a href={profileLinks.github}>my GitHub repositories</a>, <a href={profileLinks.linkedin}>my LinkedIn profile</a>, <a href={profileLinks.fiverr}>my Fiverr profile and client reviews</a>, or <Link href="/about/">my full work history</Link>, which you can save as a PDF.</p></div>
        </section>

        <section id="questions" className="mt-16 grid gap-x-16 gap-y-6 border-t pt-10 lg:grid-cols-[1fr_2fr]">
          <h2 className="text-3xl">Common questions</h2>
          <FaqList faqs={hireFaqs} />
        </section>
      </div>
      <ContactSection id="project-inquiry" source="hire" title="Tell me about the role or project" intro="For a job, send the role and your time zone. For a project, a few sentences are enough. Budget and timing are optional." />
    </main>
  );
}

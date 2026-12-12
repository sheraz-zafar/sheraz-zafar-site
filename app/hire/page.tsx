import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactForm } from '../../components/contact-form';
import { personId, profileLinks, websiteId } from '../../lib/profile';
import { siteUrl } from '../../lib/site';

const title = 'Hire an Independent Senior Software Engineer | Sheraz Zafar';
const hireUrl = `${siteUrl}/hire/`;
const description = 'Hire Sheraz Zafar for remote contract work: production SaaS, Next.js and Node.js engineering, backend integrations, and applied AI. Based in Pakistan; available worldwide.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/hire/' },
  openGraph: { title, description, url: '/hire/', type: 'website' },
};

export default function HirePage() {
  return (
    <main className="service-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'WebPage', '@id': hireUrl, url: hireUrl, name: title, description,
            about: { '@id': personId }, isPartOf: { '@id': websiteId },
            breadcrumb: { '@id': `${hireUrl}#breadcrumb` }, mainEntity: { '@id': `${hireUrl}#service` } },
          { '@type': 'BreadcrumbList', '@id': `${hireUrl}#breadcrumb`, itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
            { '@type': 'ListItem', position: 2, name: 'Hire Sheraz Zafar', item: hireUrl },
          ] },
          { '@type': 'Service', '@id': `${hireUrl}#service`, url: hireUrl,
            name: 'Independent software and systems engineering', provider: { '@id': personId },
            serviceType: ['SaaS product development', 'Backend architecture and integrations', 'Applied AI integration', 'Production reliability'],
            areaServed: 'Worldwide', description },
        ],
      }) }} />
      <nav className="service-nav" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-current="page">Hire Sheraz Zafar</span>
      </nav>
      <article>
        <h1>Hire a Senior Full-Stack &amp; SaaS Engineer for Remote Contract Work.</h1>
        <p className="hire-creative-line">Build the next SaaS feature. Keep the rest working.</p>
        <p className="service-lead">I’m Sheraz Zafar, an independent software and systems engineer based in Pakistan with 5+ years in software engineering. Founders and CTOs can hire me directly for selected remote contracts worldwide, subject to availability and time-zone fit. I build and maintain production SaaS with Next.js, React, Node.js and PostgreSQL. I also help with backend architecture and AI integration.</p>
        <a className="cta-primary" href="#project-inquiry" data-analytics-contact="form">Send a project brief →</a>
        <h2>Where I can help</h2>
        <ul>
          <li><strong>Ship a feature:</strong> reporting, customer workflows, permissions, or document automation. Agree on a first slice and acceptance checks before building.</li>
          <li><strong>Ongoing SaaS maintenance:</strong> diagnose production bugs, fix fragile integrations, add regression coverage, and leave clear handover notes.</li>
          <li><strong>Add AI to an existing product:</strong> build document extraction, cited retrieval (RAG), or voice workflows, with acceptance checks for what the system should do when it cannot give a reliable answer.</li>
          <li><strong>Scope an uncertain problem:</strong> start with paid technical discovery and get a workflow map, the main risks, and a proposed first implementation.</li>
        </ul>
        <h2>Review the engineering evidence</h2>
        <ul>
          <li><Link href="/case-studies/pos-saas-reporting/">Multi-location POS SaaS reporting</Link>: I owned the frontend implementation of seven reporting screens. The public CSV example is a separate reproducible check.</li>
          <li><Link href="/case-studies/logistics-quote-comparison/">Logistics quote comparison</Link>: I implemented extraction and deterministic comparison features. The public example uses fictional quotes.</li>
          <li><Link href="/case-studies/cited-document-retrieval/">Document retrieval with citations</Link>: a public reference that shows how to cite source passages or abstain. It is not a claim about a customer deployment.</li>
          <li><a href="https://github.com/sheraz-zafar/saas-reliability-reference">SaaS Reliability Reference on GitHub</a>: run the synthetic Next.js and PostgreSQL workspace to check tenant boundaries, roles, and job recovery. It is not a commercial deployment.</li>
        </ul>
        <h2>Check my professional profiles</h2>
        <p>Browse <a href={profileLinks.github}>my GitHub repositories</a> for runnable examples and tests, <a href={profileLinks.linkedin}>my LinkedIn profile</a> for work history, or <a href={profileLinks.fiverr}>my Fiverr profile and client reviews</a> for feedback on independent delivery.</p>
        <h2>How the first conversation works</h2>
        <p>Send a short brief with the problem, your current stack, and what a useful first result would look like. I’ll reply by email to discuss fit and scope before any work begins. Leave out credentials and private customer data.</p>
      </article>
      <section className="contact-section" id="project-inquiry" aria-labelledby="project-inquiry-title">
        <header className="contact-top">
          <h2 id="project-inquiry-title">Tell me what you need to ship or fix.</h2>
          <p>A few sentences are enough to start. Budget and timing are optional.</p>
        </header>
        <div className="contact-layout">
          {process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL
            ? <ContactForm source="hire" />
            : <p>The form is currently unavailable. Email me your project brief directly.</p>}
          <aside className="contact-aside">
            <h3>Prefer email?</h3>
            <a href="mailto:sherazzafar148@gmail.com?subject=Project%20inquiry" data-analytics-contact="email">Open email to Sheraz →</a>
          </aside>
        </div>
      </section>
    </main>
  );
}

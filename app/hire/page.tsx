import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactForm } from '../../components/contact-form';
import { siteUrl } from '../../lib/site';

const title = 'Hire a Remote Full-Stack SaaS Engineer | Sheraz Zafar';
const description = 'Hire Sheraz Zafar, a remote full-stack engineer based in Pakistan, to build SaaS features or maintain an existing product. Review production work and runnable examples.';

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
        '@context': 'https://schema.org', '@type': 'WebPage', url: `${siteUrl}/hire/`, name: title,
        description, about: { '@id': `${siteUrl}/#person` }, isPartOf: { '@id': `${siteUrl}/#website` },
      }) }} />
      <nav className="service-nav" aria-label="Hiring navigation">
        <Link href="/">Sheraz Zafar</Link>
        <a href="#project-inquiry" data-analytics-contact="form">Discuss a project →</a>
      </nav>
      <article>
        <h1>Build the next SaaS feature. Keep the rest working.</h1>
        <p className="service-lead">I help founders ship customer-facing features and maintain existing SaaS products, from React and Next.js interfaces to Node.js APIs, databases and integrations. I work remotely from Pakistan with distributed teams; we’ll confirm availability and time-zone overlap before committing.</p>
        <a className="cta-primary" href="#project-inquiry" data-analytics-contact="form">Send a project brief →</a>
        <h2>Where I can help</h2>
        <ul>
          <li><strong>Ship a feature:</strong> reporting, customer workflows, permissions, or document automation. Agree on a first slice and acceptance checks before building.</li>
          <li><strong>Ongoing SaaS maintenance:</strong> diagnose production bugs, fix fragile integrations, add regression coverage, and leave clear handover notes.</li>
          <li><strong>Scope an uncertain problem:</strong> start with paid technical discovery and get a workflow map, the main risks, and a proposed first implementation.</li>
        </ul>
        <h2>Review the engineering evidence</h2>
        <ul>
          <li><Link href="/case-studies/pos-saas-reporting/">Multi-location POS SaaS reporting</Link>: I owned the frontend implementation of seven reporting screens. The public CSV example is a separate reproducible check.</li>
          <li><Link href="/case-studies/logistics-quote-comparison/">Logistics quote comparison</Link>: I implemented extraction and deterministic comparison features. The public example uses fictional quotes.</li>
          <li><Link href="/case-studies/cited-document-retrieval/">Document retrieval with citations</Link>: a public reference that shows how to cite source passages or abstain. It is not a claim about a customer deployment.</li>
          <li><a href="https://github.com/sheraz-zafar/saas-reliability-reference">SaaS Reliability Reference on GitHub</a>: run the synthetic Next.js and PostgreSQL workspace to check tenant boundaries, roles, and job recovery. It is not a commercial deployment.</li>
        </ul>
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

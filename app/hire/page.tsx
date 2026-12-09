import type { Metadata } from 'next';
import Link from 'next/link';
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
        <Link href="/#contact" data-analytics-contact="form">Discuss a project →</Link>
      </nav>
      <article>
        <h1>Build or maintain your SaaS with a remote full-stack engineer</h1>
        <p className="service-lead">I’m Sheraz Zafar, a senior full-stack engineer based in Pakistan. I work remotely with SaaS teams to build new features and maintain existing products, across the interface, APIs and database. We’ll discuss time-zone overlap and availability when we scope the work.</p>
        <h2>Choose a starting point</h2>
        <dl>
          <dt><strong>Paid technical discovery</strong></dt>
          <dd>Useful when the scope is unclear. Expect a workflow map, key risks and decisions, and a proposed first implementation with acceptance criteria.</dd>
          <dt><strong>Scoped feature delivery</strong></dt>
          <dd>Useful when you know what needs to change. Agree on a first slice, reviewable code, validation steps and handover notes before implementation.</dd>
          <dt><strong>Ongoing SaaS maintenance</strong></dt>
          <dd>Useful when an existing product needs a steady hand. Start with a review of the most important workflows, then agree on bug fixes, regression checks, and a maintainable backlog.</dd>
          <dt><strong>Production investigation</strong></dt>
          <dd>Useful when symptoms are recurring or hard to reproduce. Bring a sanitized timeline. Expect findings tied to evidence, plus a prioritized correction or remediation plan.</dd>
        </dl>
        <h2>Find the closest match</h2>
        <ul>
          <li><Link href="/services/product-engineering/">Product engineering</Link> for a Next.js or Node.js workflow involving UI, APIs, permissions or persisted state.</li>
          <li><Link href="/services/ai-integration/">AI integration</Link> for document retrieval, cited answers and practical review controls.</li>
          <li><Link href="/services/production-reliability/">Production reliability</Link> for retries, background jobs, integrations and data consistency.</li>
        </ul>
        <h2>Review the engineering evidence</h2>
        <ul>
          <li><Link href="/case-studies/pos-saas-reporting/">Multi-location POS SaaS reporting</Link> describes the seven admin reporting screens I owned on the frontend, plus a separate runnable CSV example.</li>
          <li><Link href="/case-studies/realtime-session-recovery/">Realtime session recovery</Link> shows how to handle expired tokens and restore the right session in a runnable simulation.</li>
          <li><Link href="/case-studies/order-inventory-consistency/">Payment and inventory consistency</Link> explains the state transitions and links to a runnable public model and tests.</li>
          <li><a href="https://github.com/sheraz-zafar/cited-document-retrieval-reference">Cited document retrieval reference</a> demonstrates ranked passages, citations and abstention on synthetic fixtures.</li>
        </ul>
        <h2>What to send</h2>
        <p>Share what users need to do, what happens today, your stack, the timing constraint, and what a successful first step looks like. A short sanitized example is enough for a first conversation.</p>
        <Link className="cta-primary" href="/#contact" data-analytics-contact="form">Tell me about your project →</Link>
      </article>
    </main>
  );
}

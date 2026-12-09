import type { Metadata } from 'next';
import Link from 'next/link';
import { siteUrl } from '../../../lib/site';
import { personId, websiteId } from '../../../lib/profile';

const title = 'Reporting for a Multi-Location POS SaaS';
const description = 'How Pakistan-based full-stack engineer Sheraz Zafar owned frontend delivery for seven admin reports, including filters and CSV exports, in a production POS platform.';
const url = siteUrl + '/case-studies/pos-saas-reporting/';
const repo = 'https://github.com/sheraz-zafar/csv-reconcile';
export const metadata: Metadata = {
  title: title + ' | Sheraz Zafar', description, alternates: { canonical: url },
  openGraph: { title, description, url, type: 'article', siteName: 'Sheraz Zafar', images: [{ url: '/assets/sheraz-portrait.png', alt: 'Sheraz Zafar' }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/assets/sheraz-portrait.png'] },
};

const breadcrumbs = {
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl + '/' },
    { '@type': 'ListItem', position: 2, name: title, item: url },
  ],
};

const article = {
  '@type': 'TechArticle', '@id': url + '#article', url,
  headline: title, description, mainEntityOfPage: url,
  author: { '@type': 'Person', '@id': personId, name: 'Sheraz Zafar', url: siteUrl + '/' },
  isPartOf: { '@id': websiteId }, citation: repo,
};

export default function PosSaasReportingCaseStudy() {
  return (
    <main className="case-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': [article, breadcrumbs] }).replace(/</g, '\\u003c') }} />
      <header className="case-masthead">
        <Link className="case-brand" href="/">/ SHERAZ ZAFAR</Link>
        <nav aria-label="Case study navigation">
          <Link href="/#case-studies">Case studies</Link>
          <Link href="/hire/">Hire &amp; engagements</Link>
          <Link className="case-nav-cta" href="/#contact">Discuss a project ↗</Link>
        </nav>
      </header>
      <section className="case-hero">
        <div className="case-hero-copy">
          <Link className="case-back" href="/#case-studies">← Back to case studies</Link>
          <p className="case-eyebrow">PRODUCTION PRODUCT WORK · ANONYMIZED</p>
          <h1>{title}</h1>
          <p className="case-eyebrow">By <Link href="/#profile">Sheraz Zafar</Link></p>
          <p className="case-lead">I owned frontend delivery for seven admin reporting screens in a production point-of-sale platform. The work gave operators views to filter records and CSV exports they could review separately.</p>
          <div className="case-tags"><span>SaaS</span><span>Admin reporting</span><span>CSV exports</span></div>
        </div>
        <aside className="evidence-banner" aria-label="Evidence status">
          <span className="evidence-mark">EVIDENCE BOUNDARY</span>
          <h2>Production work, described without client details.</h2>
          <p>The public example below uses synthetic data. It is not customer code, private architecture, or proof of measured production outcomes.</p>
        </aside>
      </section>
      <section className="business-view">
        <div className="case-section-kicker">01 / THE WORKFLOW</div>
        <div className="business-content">
          <h2>Make operational records useful outside a dashboard.</h2>
          <div>
            <p>A multi-location POS generates data across stores. Admin users needed practical ways to narrow what they were viewing and export records for review, without starting from a separate reporting tool.</p>
            <p>The delivery covered seven admin reporting screens with filters and CSV export. I also contributed to merchant overview and reporting interfaces.</p>
          </div>
        </div>
      </section>
      <section className="decisions-section">
        <div className="case-section-kicker">02 / OWNERSHIP</div>
        <div className="decisions-heading"><h2>What I owned.</h2><p>Frontend delivery within a shared backend and frontend team.</p></div>
        <div className="decision-list">
          <article className="decision-card"><span className="decision-index">01 / FRONTEND</span><h3>Reporting screens and operator controls</h3><p>I implemented the report interfaces, filters and CSV export controls, and worked with the team to connect them to reporting APIs.</p></article>
          <article className="decision-card"><span className="decision-index">02 / API BOUNDARY</span><h3>Reporting logic is a team responsibility</h3><p>My delivery ownership was the frontend. The backend and source data were shared team work, not systems I built alone. Reconciliation belongs against the source records rather than relying on what a screen appears to show.</p></article>
        </div>
      </section>
      <section className="business-view">
        <div className="case-section-kicker">03 / ARCHITECTURE</div>
        <div className="business-content">
          <h2>Keep reporting ownership visible.</h2>
          <div>
            <figure>
              <ol>
                <li><strong>Operator inputs:</strong> choose a report and apply filters.</li>
                <li><strong>Frontend I owned:</strong> React reporting screens call the reporting endpoints and present the results and CSV controls.</li>
                <li><strong>Shared team systems:</strong> backend report APIs and source records supply the result set.</li>
                <li><strong>Operator output:</strong> review the records in the interface or use the CSV export.</li>
              </ol>
              <figcaption>High-level interface and ownership map, not the client's private deployment topology.</figcaption>
            </figure>
            <h3>Reliability and access boundaries</h3>
            <p>A filtered screen and its export need to be checked against the same intended data scope. For a location-scoped report, permissions belong on the backend; a location selector is not an access-control boundary. The public example below tests record reconciliation, not the client's permission model or production performance.</p>
          </div>
        </div>
      </section>
      <section className="business-view">
        <div className="case-section-kicker">04 / PUBLIC EXAMPLE</div>
        <div className="business-content">
          <h2>Inspect a reporting check.</h2>
          <div>
            <p><a href={repo}>CSV Reconcile ↗</a> is an open-source example I built separately. It compares two synthetic exports by a stable business key and shows which records were added, missing or changed. It does not reproduce the client’s reporting system.</p>
            <p>From the example repository, run <code>python3 reconcile.py before.csv after.csv --key warehouse --key sku --decimal price</code> and then <code>python3 -m unittest -v</code>.</p>
            <p><Link href="/hire/">Discuss a SaaS reporting or maintenance project ↗</Link></p>
          </div>
        </div>
      </section>
    </main>
  );
}

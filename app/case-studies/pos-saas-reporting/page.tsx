import Link from 'next/link';
import { CaseSection, EvidenceCase, Points, RelatedCases, evidenceCaseMetadata } from '../_shared/evidence-case';

const repo = 'https://github.com/sheraz-zafar/csv-reconcile';
const meta = {
  slug: 'pos-saas-reporting',
  title: 'Reporting for a Multi-Location POS SaaS',
  description: 'How Pakistan-based full-stack engineer Sheraz Zafar owned frontend delivery for seven admin reports, including filters and CSV exports, in a production POS platform.',
  citation: repo,
};
export const metadata = evidenceCaseMetadata(meta);

export default function PosSaasReportingCaseStudy() {
  return <EvidenceCase meta={meta} status="Production product work, anonymized"
    lead="I owned frontend delivery for seven admin reporting screens in a production point-of-sale platform. Operators got views they could filter and CSV exports they could review separately."
    role="Frontend delivery for the seven reports. The backend and source data were shared team work."
    stack="React, reporting APIs, CSV exports"
    boundary="No measured production outcomes are claimed. The public example uses synthetic data and is not customer code or private architecture.">
    <CaseSection title="Make operational records useful outside a dashboard">
      <p>A multi-location POS generates data across stores. Admin users needed practical ways to narrow what they were viewing and export records for review, without starting from a separate reporting tool.</p>
      <p>The delivery covered seven admin reporting screens with filters and CSV export. I also contributed to merchant overview and reporting interfaces.</p>
    </CaseSection>
    <CaseSection title="What I owned">
      <Points items={[
        { title: 'Reporting screens and operator controls', body: 'I implemented the report interfaces, filters and CSV export controls, and worked with the team to connect them to reporting APIs.' },
        { title: 'Reporting logic was a team responsibility', body: 'My delivery ownership was the frontend. The backend and source data were shared team work, not systems I built alone. Reconciliation belongs against the source records rather than relying on what a screen appears to show.' },
      ]} />
    </CaseSection>
    <CaseSection title="Who owned each step">
      <figure>
        <ol>
          <li><strong>Operator inputs:</strong> choose a report and apply filters.</li>
          <li><strong>Frontend I owned:</strong> React reporting screens call the reporting endpoints and present the results and CSV controls.</li>
          <li><strong>Shared team systems:</strong> backend report APIs and source records supply the result set.</li>
          <li><strong>Operator output:</strong> review the records in the interface or use the CSV export.</li>
        </ol>
        <figcaption className="text-muted-foreground mt-4 text-sm">High-level interface and ownership map, not the client’s private deployment topology.</figcaption>
      </figure>
      <h3>Reliability and access boundaries</h3>
      <p>A filtered screen and its export need to be checked against the same intended data scope. For a location-scoped report, permissions belong on the backend; a location selector is not an access-control boundary. The public example below tests record reconciliation, not the client’s permission model or production performance.</p>
    </CaseSection>
    <CaseSection title="Inspect a reporting check">
      <p><a href={repo}>CSV Reconcile</a> is an open-source example I built separately. It compares two synthetic exports by a stable business key and shows which records were added, missing or changed. It does not reproduce the client’s reporting system.</p>
      <p>From the example repository, run <code>python3 reconcile.py before.csv after.csv --key warehouse --key sku --decimal price</code> and then <code>python3 -m unittest -v</code>.</p>
      <p><Link href="/hire/">Discuss a SaaS reporting or maintenance project</Link></p>
    </CaseSection>
    <RelatedCases current={meta.slug} service="/services/product-engineering/" serviceName="SaaS product engineering" />
  </EvidenceCase>;
}

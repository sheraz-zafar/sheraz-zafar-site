import { Architecture, CaseSection, EvidenceCase, RelatedCases, evidenceCaseMetadata } from '../_shared/evidence-case';
import { compareFixtureQuotes, formatFixtureUSD, syntheticQuotes } from './quote-fixture';

const meta = {
  slug: 'logistics-quote-comparison',
  title: 'Comparing Logistics Quotes from PDFs and Spreadsheets',
  description: 'An anonymized logistics case study by Sheraz Zafar: PDF and spreadsheet extraction, deterministic quote comparison, and a fictional example you can inspect.',
};
export const metadata = evidenceCaseMetadata(meta);

export default function LogisticsQuoteComparison() {
  const totals = compareFixtureQuotes(syntheticQuotes);
  return <EvidenceCase meta={meta} label="INDEPENDENT CLIENT ENGAGEMENT · ANONYMIZED"
    lead="I implemented data extraction and deterministic comparison features for a workflow that used PDFs and spreadsheets to compare logistics options."
    boundaryTitle="Delivered features. No public client deployment or metrics."
    boundary="The diagram is a high-level explanation of my contribution. The sample is fictional and separate from client code, documents, vendor identities, and prices."
    tags={['PDF ingestion', 'Excel ingestion', 'AI-assisted extraction', 'Deterministic rules']}>
    <CaseSection n="01" label="THE WORKFLOW" title="A headline price is not the full quote.">
      <p>Quotes can arrive as PDFs or spreadsheets and describe similar items with different terms. People comparing options need to see what is included before deciding which option to follow up on.</p>
      <p>My scope in this engagement was extraction and comparison features inside a web application. I am not claiming ownership of the overall platform, deployment, source systems, or vendor process.</p>
    </CaseSection>
    <CaseSection n="02" label="ARCHITECTURE" title="Separate extraction from comparison.">
      <Architecture title="Simplified workflow diagram; not a client deployment diagram" steps={[
        { title: 'PDF and spreadsheet inputs', detail: 'Read the supplied quote information.' },
        { title: 'Extraction', detail: 'Turn unstructured content into fields the comparison feature can use.' },
        { title: 'Deterministic comparison', detail: 'Apply explicit rules to comparable fields rather than asking a model to choose a result.' },
        { title: 'Review and follow-up', detail: 'Present normalized results and leave uncertain values for a person to resolve.' },
      ]}/>
      <p>Extraction can make a best-effort interpretation. Comparison needs a consistent basis. Do not treat an absent fee as zero, infer a currency conversion, or silently mix per-shipment and per-container quotes.</p>
      <p>The browser/server split, databases, hosting, and deployment details of the client system are not public. For a new implementation I would validate uploads, isolate document access by tenant, and avoid putting raw documents or vendor rates in logs.</p>
    </CaseSection>
    <CaseSection n="03" label="PUBLIC EXAMPLE" title="The cheapest headline price needs review.">
      <p>This server-rendered example compares complete USD quotes on a per-shipment basis. It uses integer cents, not floating-point arithmetic, for the calculation. Sample C is excluded because its surcharge is missing.</p>
      <div style={{overflowX: 'auto'}}><table>
        <caption>Fictional quotes, one shipment, USD</caption>
        <thead><tr><th scope="col">Quote</th><th scope="col">Freight</th><th scope="col">Surcharge</th><th scope="col">Comparable total</th></tr></thead>
        <tbody>{syntheticQuotes.map((quote, i) => {
          const { total } = totals[i];
          return <tr key={quote.supplier}>
          <th scope="row">{quote.supplier}</th>
          <td>{formatFixtureUSD(quote.freight)}</td>
          <td>{quote.surcharge === null ? 'Missing' : formatFixtureUSD(quote.surcharge)}</td>
          <td>{total === null ? 'Review required' : formatFixtureUSD(total)}</td>
        </tr>;
        })}</tbody>
      </table></div>
      <p>The example can establish why the complete Sample B quote is lower than Sample A. It does not validate PDF parsing accuracy, predict savings, or claim a client outcome.</p>
    </CaseSection>
    <CaseSection n="04" label="NEXT" title="Related work and engineering services.">
      <RelatedCases current={meta.slug} service="/services/product-engineering/" serviceName="SaaS product engineering services" />
    </CaseSection>
  </EvidenceCase>;
}

import { Architecture, CaseSection, EvidenceCase, RelatedCases, evidenceCaseMetadata } from '../_shared/evidence-case';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { compareFixtureQuotes, formatFixtureUSD, syntheticQuotes } from './quote-fixture';

const meta = {
  slug: 'logistics-quote-comparison',
  title: 'Comparing Logistics Quotes from PDFs and Spreadsheets',
  description: 'An anonymized logistics case study by Sheraz Zafar: PDF and spreadsheet extraction, deterministic quote comparison, and a fictional example you can inspect.',
};
export const metadata = evidenceCaseMetadata(meta);

export default function LogisticsQuoteComparison() {
  const totals = compareFixtureQuotes(syntheticQuotes);
  return <EvidenceCase meta={meta} status="Independent client delivery, anonymized"
    lead="I implemented data extraction and deterministic comparison features for a workflow that used PDFs and spreadsheets to compare logistics options."
    role="I built the extraction and comparison features, not the overall platform."
    stack="PDF and Excel ingestion, AI-assisted extraction, deterministic rules"
    boundary="The diagram is a high-level explanation of my contribution. The sample is fictional and separate from client code, documents, vendor identities, and prices.">
    <CaseSection title="A headline price is not the full quote">
      <p>Quotes can arrive as PDFs or spreadsheets and describe similar items with different terms. People comparing options need to see what is included before deciding which option to follow up on.</p>
      <p>My scope in this engagement was extraction and comparison features inside a web application. I am not claiming ownership of the overall platform, deployment, source systems, or vendor process.</p>
    </CaseSection>
    <CaseSection title="Separate extraction from comparison">
      <Architecture title="Simplified workflow diagram; not a client deployment diagram" steps={[
        { title: 'PDF and spreadsheet inputs', detail: 'Read the supplied quote information.' },
        { title: 'Extraction', detail: 'Turn unstructured content into fields the comparison feature can use.' },
        { title: 'Deterministic comparison', detail: 'Apply explicit rules to comparable fields rather than asking a model to choose a result.' },
        { title: 'Review and follow-up', detail: 'Present normalized results and leave uncertain values for a person to resolve.' },
      ]}/>
      <p>Extraction can make a best-effort interpretation. Comparison needs a consistent basis. Do not treat an absent fee as zero, infer a currency conversion, or silently mix per-shipment and per-container quotes.</p>
      <p>The browser/server split, databases, hosting, and deployment details of the client system are not public. For a new implementation I would validate uploads, isolate document access by tenant, and avoid putting raw documents or vendor rates in logs.</p>
    </CaseSection>
    <CaseSection title="The cheapest headline price needs review">
      <p>This server-rendered example compares complete USD quotes on a per-shipment basis. It uses integer cents, not floating-point arithmetic, for the calculation. Sample C is excluded because its surcharge is missing.</p>
      <Table className="text-base">
        <TableCaption>Fictional quotes, one shipment, USD</TableCaption>
        <TableHeader><TableRow><TableHead scope="col">Quote</TableHead><TableHead scope="col">Freight</TableHead><TableHead scope="col">Surcharge</TableHead><TableHead scope="col">Comparable total</TableHead></TableRow></TableHeader>
        <TableBody>{syntheticQuotes.map((quote, i) => {
          const { total } = totals[i];
          return <TableRow key={quote.supplier}>
          <TableHead scope="row">{quote.supplier}</TableHead>
          <TableCell>{formatFixtureUSD(quote.freight)}</TableCell>
          <TableCell>{quote.surcharge === null ? 'Missing' : formatFixtureUSD(quote.surcharge)}</TableCell>
          <TableCell>{total === null ? <mark>Review required</mark> : formatFixtureUSD(total)}</TableCell>
        </TableRow>;
        })}</TableBody>
      </Table>
      <p>The example can establish why the complete Sample B quote is lower than Sample A. It does not validate PDF parsing accuracy, predict savings, or claim a client outcome.</p>
    </CaseSection>
    <RelatedCases current={meta.slug} service="/services/product-engineering/" serviceName="SaaS product engineering services" />
  </EvidenceCase>;
}

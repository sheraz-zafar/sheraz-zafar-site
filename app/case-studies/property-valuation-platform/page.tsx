import { CaseSection, EvidenceCase, Points, RelatedCases, SystemMap, evidenceCaseMetadata } from '../_shared/evidence-case';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const meta = {
  slug: 'property-valuation-platform',
  title: 'Fairmark: Valuing Property When the Data Is Unreliable',
  description: 'System design case study by Sheraz Zafar: comparable-sale filtering, valuation rules, stale listings, caching and request deduplication on a property platform.',
};
export const metadata = evidenceCaseMetadata(meta);

export default function PropertyValuationPlatform() {
  return <EvidenceCase meta={meta} status="Client delivery, project name changed"
    lead="A property valuation is only as good as the sales it is compared with. This platform had to give a sensible figure even when the outside data was old, missing or inconsistent."
    role="I built the comparable filtering, valuation rules, stale-record handling, caching and request deduplication, and fixed regressions found in client testing."
    stack="PostgreSQL, caching, external property data API"
    boundary="The project name is changed and the client is not named. No client data, screenshots or results are shown.">
    <CaseSection title="One wrong comparable changes the answer">
      <p>The platform searched properties through an outside provider and valued them from comparable sales. Some records were stale and some could not be used. Filters did not always agree with the figure on screen.</p>
      <p>The job was to make one path from search to valuation, so that the sales a person selects are exactly the sales behind the number.</p>
    </CaseSection>
    <CaseSection title="How the system fits together" wide>
      <SystemMap caption="Simplified diagram. The client’s private architecture is not shown." stages={[
        { tone: 'mint', name: 'Search', parts: [{ title: 'Search filters', detail: 'Location and property details the user picks.' }, { title: 'Request check', detail: 'Identical requests share one provider call.' }] },
        { tone: 'sky', name: 'Data', parts: [{ title: 'Provider API', detail: 'Outside source of listings and sales.' }, { title: 'Cache', detail: 'Saves repeat calls, which cost time and credits.' }] },
        { tone: 'lilac', name: 'Rules', parts: [{ title: 'Qualify comparables', detail: 'Drop records that are stale or cannot be compared.' }, { title: 'Value the property', detail: 'Calculate from the selected comparables only.' }] },
        { tone: 'sun', name: 'Result', parts: [{ title: 'Property page', detail: 'Shows the figure with the sales behind it.' }, { title: 'Fallback state', detail: 'Says so when a listing is no longer available.' }] },
      ]} />
    </CaseSection>
    <CaseSection title="Decisions that shaped it">
      <Points items={[
        { title: 'Qualify first, calculate second', body: 'Filtering and valuation are separate steps. You can check which sales were accepted before arguing about the number.' },
        { title: 'Only selected sales count', body: 'The calculation reads the same selection the user sees. A hidden record cannot move the result.' },
        { title: 'Fewer calls to the provider', body: 'Caching and request deduplication reduce repeat calls. The tradeoff is freshness, so stale records need their own handling.' },
      ]} />
    </CaseSection>
    <CaseSection title="When something goes wrong">
      <Table className="text-base">
        <TableHeader><TableRow><TableHead scope="col">What happens</TableHead><TableHead scope="col">What the system should do</TableHead></TableRow></TableHeader>
        <TableBody>
          <TableRow><TableHead scope="row" className="whitespace-normal">A listing has gone stale</TableHead><TableCell className="whitespace-normal">Show that it is unavailable instead of a broken page.</TableCell></TableRow>
          <TableRow><TableHead scope="row" className="whitespace-normal">Two identical searches run together</TableHead><TableCell className="whitespace-normal">Make one provider call and share the answer.</TableCell></TableRow>
          <TableRow><TableHead scope="row" className="whitespace-normal">A comparable lacks a needed value</TableHead><TableCell className="whitespace-normal">Leave it out of the calculation.</TableCell></TableRow>
          <TableRow><TableHead scope="row" className="whitespace-normal">The provider is down</TableHead><TableCell className="whitespace-normal">Show the failure clearly. Never present a guess as a valuation.</TableCell></TableRow>
        </TableBody>
      </Table>
    </CaseSection>
    <CaseSection title="What I’m not claiming">
      <p>I have no measured figures to publish for valuation accuracy, speed or business results. The table describes the design intent, not a test report.</p>
    </CaseSection>
    <RelatedCases current={meta.slug} service="/services/product-engineering/" serviceName="SaaS product engineering" />
  </EvidenceCase>;
}

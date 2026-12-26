import { CaseSection, EvidenceCase, Points, RelatedCases, SystemMap, evidenceCaseMetadata } from '../_shared/evidence-case';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const meta = {
  slug: 'digital-key-delivery',
  title: 'Keyshelf: Never Send the Same Digital Key Twice',
  description: 'System design case study by Sheraz Zafar: webhook intake, transactional stock assignment and an admin dashboard for delivering digital keys.',
};
export const metadata = evidenceCaseMetadata(meta);

export default function DigitalKeyDelivery() {
  return <EvidenceCase meta={meta} status="Client MVP, project name changed"
    lead="Selling a digital key looks simple until two orders arrive at the same moment. This MVP takes orders by webhook and assigns stock under one strict rule: one key, one order."
    role="I built the NestJS backend, webhook intake and Next.js admin dashboard, and deployed them to a server."
    stack="NestJS, Next.js, PostgreSQL, WebSockets, webhooks"
    boundary="The project name is changed and the client is not named. Delivery through the outside provider was not validated end to end.">
    <CaseSection title="A key cannot be taken back">
      <p>A physical item can be returned to the shelf. Once a customer has seen a digital key, it is gone. Sending it twice means one buyer paid for nothing.</p>
      <p>Webhooks make this harder. They can arrive twice, late or at the same time, so the stock rule has to live in the database and not in the screen.</p>
    </CaseSection>
    <CaseSection title="How the system fits together" wide>
      <SystemMap caption="Simplified diagram. The client’s private architecture is not shown." stages={[
        { tone: 'coral', name: 'Order', parts: [{ title: 'Incoming webhook', detail: 'A sales channel reports a new order.' }] },
        { tone: 'lilac', name: 'Backend', parts: [{ title: 'Validate', detail: 'Check the event before acting on it.' }, { title: 'Recognise repeats', detail: 'The same order must not start a second delivery.' }] },
        { tone: 'mint', name: 'Database', parts: [{ title: 'Assign one key', detail: 'Pick and mark a key in one transaction.' }, { title: 'Order record', detail: 'Links the key to its order.' }] },
        { tone: 'sun', name: 'Operations', parts: [{ title: 'Response', detail: 'Returns the outcome to the channel.' }, { title: 'Admin dashboard', detail: 'Stock and orders update live.' }] },
      ]} />
    </CaseSection>
    <CaseSection title="Decisions that shaped it">
      <Points items={[
        { title: 'The database decides', body: 'Picking a key and marking it as used belong in one transaction. Two orders at the same moment cannot both win.' },
        { title: 'Expect every webhook twice', body: 'The order reference identifies the work. A repeat should return the first result, not take another key.' },
        { title: 'Show operators the stock', body: 'A live dashboard lets a person see low stock and stuck orders before a customer writes in.' },
      ]} />
    </CaseSection>
    <CaseSection title="When something goes wrong">
      <Table className="text-base">
        <TableHeader><TableRow><TableHead scope="col">What happens</TableHead><TableHead scope="col">What the system should do</TableHead></TableRow></TableHeader>
        <TableBody>
          <TableRow><TableHead scope="row" className="whitespace-normal">Two orders want the last key</TableHead><TableCell className="whitespace-normal">One gets it. The other is reported as out of stock.</TableCell></TableRow>
          <TableRow><TableHead scope="row" className="whitespace-normal">The same webhook arrives again</TableHead><TableCell className="whitespace-normal">Return the earlier result and assign nothing new.</TableCell></TableRow>
          <TableRow><TableHead scope="row" className="whitespace-normal">Stock runs out</TableHead><TableCell className="whitespace-normal">Hold the order and show it to an operator.</TableCell></TableRow>
          <TableRow><TableHead scope="row" className="whitespace-normal">The outside provider is unreachable</TableHead><TableCell className="whitespace-normal">Keep the order visible as unresolved.</TableCell></TableRow>
        </TableBody>
      </Table>
    </CaseSection>
    <CaseSection title="What I’m not claiming">
      <p>The backend and dashboard were deployed and received webhooks. The final step through the outside provider depended on access I did not have, so I do not claim a full production launch. The table describes the design, not measured results.</p>
    </CaseSection>
    <RelatedCases current={meta.slug} service="/services/backend-development/" serviceName="Backend and API development" />
  </EvidenceCase>;
}

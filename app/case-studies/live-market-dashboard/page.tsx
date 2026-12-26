import { CaseSection, EvidenceCase, Points, RelatedCases, SystemMap, evidenceCaseMetadata } from '../_shared/evidence-case';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const meta = {
  slug: 'live-market-dashboard',
  title: 'Tickline: One Live Price Across a Whole Dashboard',
  description: 'System design case study by Sheraz Zafar: shared price state, WebSocket reconnection and honest stale-data states on a live market dashboard.',
};
export const metadata = evidenceCaseMetadata(meta);

export default function LiveMarketDashboard() {
  return <EvidenceCase meta={meta} status="Client delivery, project name changed"
    lead="When the same price appears in four places, all four must agree. This dashboard needed one live source of truth, and a clear way to show when the feed had stopped."
    role="I built the shared price state, WebSocket reconnection, watchlist reliability and the loading, error and fallback states. The client supplied the design direction."
    stack="WebSockets, external market data, responsive web dashboard"
    boundary="The project name is changed and the client is not named. No market data, screenshots or accuracy figures are shown.">
    <CaseSection title="Two prices for the same thing">
      <p>Different parts of the dashboard could show different prices for the same market. After a dropped connection, an old number could still look live.</p>
      <p>Fixing each widget alone would have hidden the cause. The price needed one owner, and every widget needed to read from it.</p>
    </CaseSection>
    <CaseSection title="How the system fits together" wide>
      <SystemMap caption="Simplified diagram. The client’s private architecture is not shown." stages={[
        { tone: 'sky', name: 'Source', parts: [{ title: 'Market data feed', detail: 'Outside provider of live prices.' }] },
        { tone: 'cobalt', name: 'Connection', parts: [{ title: 'WebSocket client', detail: 'Receives updates as they happen.' }, { title: 'Reconnect logic', detail: 'Detects a drop and restores the feed.' }] },
        { tone: 'mint', name: 'Shared state', parts: [{ title: 'Current price', detail: 'One value for each market.' }, { title: 'Freshness', detail: 'Knows if the value is live, loading or old.' }] },
        { tone: 'sun', name: 'Screens', parts: [{ title: 'Dashboard sections', detail: 'All read the same shared price.' }, { title: 'Watchlist', detail: 'Uses the same state, not its own copy.' }] },
      ]} />
    </CaseSection>
    <CaseSection title="Decisions that shaped it">
      <Points items={[
        { title: 'One owner for every price', body: 'Widgets subscribe to shared state instead of fetching for themselves. They cannot drift apart when they read the same value.' },
        { title: 'Treat freshness as data', body: 'Live, loading, delayed and failed are real states with their own display. A number without its state can mislead.' },
        { title: 'Keep the connection out of the screens', body: 'Reconnection lives in one layer. Screens do not need to know how the feed recovers.' },
      ]} />
    </CaseSection>
    <CaseSection title="When something goes wrong">
      <Table className="text-base">
        <TableHeader><TableRow><TableHead scope="col">What happens</TableHead><TableHead scope="col">What the system should do</TableHead></TableRow></TableHeader>
        <TableBody>
          <TableRow><TableHead scope="row" className="whitespace-normal">The socket drops</TableHead><TableCell className="whitespace-normal">Mark prices as not live and reconnect.</TableCell></TableRow>
          <TableRow><TableHead scope="row" className="whitespace-normal">The feed is slow to start</TableHead><TableCell className="whitespace-normal">Show a loading state, not a zero.</TableCell></TableRow>
          <TableRow><TableHead scope="row" className="whitespace-normal">The provider fails</TableHead><TableCell className="whitespace-normal">Use the fallback and say that it is one.</TableCell></TableRow>
          <TableRow><TableHead scope="row" className="whitespace-normal">A watchlist item changes</TableHead><TableCell className="whitespace-normal">Update it from the shared state with everything else.</TableCell></TableRow>
        </TableBody>
      </Table>
    </CaseSection>
    <CaseSection title="What I’m not claiming">
      <p>The client approved the pricing work. I am not publishing latency, uptime or price-accuracy figures, because I have no independent measurement to back them.</p>
    </CaseSection>
    <RelatedCases current={meta.slug} service="/services/realtime-systems/" serviceName="Realtime systems" />
  </EvidenceCase>;
}

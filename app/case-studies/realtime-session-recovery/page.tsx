import { Architecture, CaseSection, EvidenceCase, RelatedCases, evidenceCaseMetadata } from '../_shared/evidence-case';

const repo = 'https://github.com/sheraz-zafar/realtime-session-recovery-lab';
const poc = 'https://github.com/sheraz-zafar/retell-ai-POC';
const regression = repo + '/commit/0c2162add7eb5fbf45594905cc9f323cd5967c3f';
const meta = {
  slug: 'realtime-session-recovery',
  title: 'Realtime Session Recovery for WebSocket and Voice Apps',
  description: 'Sheraz Zafar’s runnable TypeScript lab tests token expiry, duplicate reconnects and stale session acknowledgments, with a separate public voice dashboard proof of concept.',
  citation: repo,
};
export const metadata = evidenceCaseMetadata(meta);

export default function RealtimeSessionRecoveryCaseStudy() {
  return <EvidenceCase meta={meta} label="OPEN-SOURCE RELIABILITY LAB · SEPARATE VOICE POC"
    lead="The socket says connected, but the application session is no longer valid. I built a TypeScript lab that makes the difference visible and exercises recovery after token expiry, delayed results and repeated retries."
    boundaryTitle="Runnable simulation and separate voice proof of concept."
    boundary="The recovery lab uses no real tokens, network services, audio or customer data. The voice dashboard is separate. Neither artifact demonstrates a production voice deployment or measured customer outcomes."
    tags={['TypeScript', 'WebSocket sessions', 'Next.js voice PoC', 'Recovery tests']}>
    <CaseSection n="01" label="WHY IT MATTERS" title="Why can a connected WebSocket still be signed out?">
      <p>A connection can open before the backend validates the current session. If the token expired while the browser was offline, showing a connected badge immediately can leave a dashboard or voice control surface appearing ready while its events are no longer valid.</p>
      <p>I built the simulation, side-by-side status indicators, state reducer and tests. The optimistic transport-only indicator is intentionally incorrect. The other shows how a client waits for acceptance of the current session.</p>
    </CaseSection>
    <CaseSection n="02" label="ARCHITECTURE" title="Track which reconnect attempt owns the result.">
      <Architecture title="Simulated client recovery and acceptance" steps={[
        { title: 'Browser status and controls', detail: 'Inject offline, expired-session and reconnect events.' },
        { title: 'TypeScript state reducer', detail: 'Choose refresh, reconnect, blocked or connected from explicit state.' },
        { title: 'Simulated completion', detail: 'Attach a generation identifier to refresh and acceptance events.' },
        { title: 'Current-session acceptance', detail: 'Reject late acceptance from an earlier attempt and show the current accepted state.' },
      ]}/>
      <p>The state lives in memory. There is no database or infrastructure dependency in the lab. Repeated reconnect requests share the in-flight attempt. A failed or timed-out refresh surfaces a retryable state instead of treating transport readiness as authorization.</p>
      <p>Server-side authorization, transport cancellation, bounded backoff, and structured logs are production requirements, not features proven by a browser simulation. In voice products, failed recovery must not be represented as a live audio session.</p>
    </CaseSection>
    <CaseSection n="03" label="SEPARATE VOICE POC" title="Give voice operators a place to inspect calls.">
      <p>My separate <a href={poc}>Retell API dashboard proof of concept ↗</a> uses Next.js and TypeScript for call history, agent status, and usage views. It includes a server-side integration and mock data for local development. It does not incorporate the recovery lab, demonstrate tenant isolation, or substantiate production voice traffic.</p>
      <p>A real call-operations dashboard should restrict access to recordings and customer metadata, enforce retention, and establish account boundaries before serving call records. These are design requirements, not claims about the PoC.</p>
    </CaseSection>
    <CaseSection n="04" label="REPRODUCE" title="Break a session and inspect the recovery.">
      <p>With Node.js 24+, run <code>npm start</code> and <code>npm test</code>. Start a session, go offline, expire it, then go online. Inject a reconnect race and observe which status waits for the current acceptance. The <a href={regression}>stale-acknowledgment regression ↗</a> documents that concrete failure mode.</p>
      <p><a href={repo}>Inspect the MIT-licensed lab, demo controls and tests ↗</a></p>
      <RelatedCases current={meta.slug} service="/services/production-reliability/" serviceName="Production reliability engineering" />
    </CaseSection>
  </EvidenceCase>;
}

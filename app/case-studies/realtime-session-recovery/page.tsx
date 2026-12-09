import type { Metadata } from 'next';
import Link from 'next/link';
import { siteUrl } from '../../../lib/site';
import { personId, websiteId } from '../../../lib/profile';

const title = 'Realtime Session Recovery Lab';
const description = 'Sheraz Zafar’s open TypeScript lab shows how to recover a WebSocket session after token expiry without duplicate reconnects or stale responses.';
const url = siteUrl + '/case-studies/realtime-session-recovery/';
const repo = 'https://github.com/sheraz-zafar/realtime-session-recovery-lab';
export const metadata: Metadata = { title: 'WebSocket Session Recovery Lab | Sheraz Zafar', description, alternates: { canonical: url }, openGraph: { title, description, url, type: 'article' } };

const article = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  '@id': url + '#article',
  url,
  headline: title,
  description,
  mainEntityOfPage: url,
  author: { '@type': 'Person', '@id': personId, name: 'Sheraz Zafar', url: siteUrl + '/' },
  isPartOf: { '@id': websiteId },
  citation: repo,
};

export default function RealtimeSessionRecoveryCaseStudy() {
  return <main className="case-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
    <header className="case-masthead"><Link className="case-brand" href="/">/ SHERAZ ZAFAR</Link><nav aria-label="Case study navigation"><Link href="/#case-studies">Case studies</Link><Link href="/services/production-reliability/">Reliability services</Link><Link className="case-nav-cta" href="/#contact">Discuss a project ↗</Link></nav></header>
    <section className="case-hero"><div className="case-hero-copy"><Link className="case-back" href="/#case-studies">← Back to case studies</Link><p className="case-eyebrow">OPEN-SOURCE ENGINEERING CASE STUDY</p><h1>{title}</h1><p className="case-eyebrow">By <Link href="/#profile">Sheraz Zafar</Link></p><p className="case-lead">The socket says connected, but the user’s session has expired. This lab makes the mismatch visible and shows how the app can recover without opening duplicate connections or accepting stale responses.</p><div className="case-tags"><span>TypeScript</span><span>Realtime systems</span><span>Session reliability</span></div></div><aside className="evidence-banner" aria-label="Evidence status"><span className="evidence-mark">EVIDENCE BOUNDARY</span><h2>Runnable simulation, not a production authentication library.</h2><p>No real tokens, network services, or customer data. This illustrates behavior, not measured production improvements.</p></aside></section>
    <section className="business-view"><div className="case-section-kicker">01 / WHY IT MATTERS</div><div className="business-content"><h2>Why can a connected WebSocket still be signed out?</h2><div><p>The connection can open before the backend validates the application session. If the token expired while the browser was disconnected, the app should refresh it and wait until the new session is accepted before showing the user as connected.</p><p>On live dashboards and in collaboration tools, a false connected state can leave people looking at stale data without realizing it. The lab compares an optimistic transport indicator with one that waits for the current application session to be accepted.</p></div></div></section>
    <section className="decisions-section"><div className="case-section-kicker">02 / DESIGN</div><div className="decisions-heading"><h2>Make recovery<br/><em>an explicit state.</em></h2><p>A pure reducer tracks offline, refresh, reconnect, connected, and blocked states.</p></div><div className="decision-list"><article className="decision-card"><span className="decision-index">01 / OWNERSHIP</span><h3>Reject completions from an outdated attempt.</h3><p>Each attempt gets a generation. A late acceptance cannot mark a newer session connected.</p></article><article className="decision-card"><span className="decision-index">02 / RECOVERY</span><h3>Coalesce retries and surface refresh failures.</h3><p>An in-flight reconnect absorbs duplicate requests. A failed or timed-out refresh exposes a retryable state rather than leaving the interface falsely connected.</p></article></div></section>
    <section className="business-view"><div className="case-section-kicker">03 / REPRODUCE IT</div><div className="business-content"><h2>Run the lab.<br/><em>Break the session.</em></h2><div><p>With Node.js 24+, run <code>npm start</code> and <code>npm test</code>. Try going offline, expiring the session, then coming online. Next, inject a reconnect race or refresh timeout.</p><p><a href={repo}>View the MIT-licensed lab and run instructions ↗</a></p><p>In production, this pattern still requires transport cancellation, bounded backoff, observability, and server-side authorization.</p><p><Link href="/#contact">Discuss a paid realtime reliability diagnostic ↗</Link></p></div></div></section>
  </main>;
}

import ArchitectureExplorer from '@/components/architecture/architecture-explorer';
import { orderInventoryAnalysis as item } from '@/lib/case-studies';
import { CaseSection, EvidenceCase, Points, RelatedCases, evidenceCaseMetadata } from '../_shared/evidence-case';

const meta = {
  slug: item.slug,
  title: 'Keeping Order, Payment and Inventory State Consistent',
  description: 'An interactive engineering analysis by Sheraz Zafar: what should happen to orders and stock when a payment callback is late, repeated or never arrives.',
  about: ['Order management', 'Payment processing', 'Inventory consistency', 'Reliability engineering'],
  genre: 'Illustrative engineering analysis',
};
export const metadata = evidenceCaseMetadata(meta);

export default function CaseStudyPage() {
  return <EvidenceCase meta={meta} status="Illustrative engineering analysis"
    lead={item.summary}
    role="I wrote the analysis, the interactive explorer, and the tested state model behind it."
    stack="Architecture concepts and a small JavaScript state model"
    boundary="Anything about a real deployment. This is not a client project report, and no client architecture is shown.">
    <CaseSection title="One checkout, several sources of truth">
      <p>{item.problem}</p>
      <p>The questions this page works through:</p>
      <ul>{item.scope.map((scope) => <li key={scope}>{scope}</li>)}</ul>
    </CaseSection>
    <CaseSection title="Explore the system" wide>
      <p className="mb-8 max-w-[65ch]">Pick a component, a payment outcome, the order lifecycle, or a failure mode. Every view is a reference model, not a particular production deployment.</p>
      <ArchitectureExplorer example={item} />
    </CaseSection>
    <CaseSection title="Trade-offs worth deciding early">
      <p>These are reasoned options for the general problem, not decision records from a client engagement.</p>
      {item.decisions.map((decision) => <div key={decision.question}>
        <h3>{decision.question}</h3>
        <ul className="mt-3">{decision.options.map((option) => <li key={option}>{option}</li>)}</ul>
        <p className="mt-3 font-semibold">{decision.selected}</p>
        <p className="mt-2">{decision.tradeoff}</p>
      </div>)}
    </CaseSection>
    <CaseSection title="What production adds">
      <Points items={item.productionConcerns.map(({ title, description }) => ({ title, body: description }))} />
      <p className="text-muted-foreground">These are design considerations for the example. No specific client implementation is claimed to include them.</p>
    </CaseSection>
    <CaseSection id="validation" title="Test the transitions that carry risk">
      <p>A small executable state model accompanies this analysis. Its automated checks cover the model’s declared invariants only; they do not test a payment provider, database durability, production concurrency, or any client deployment.</p>
      <Points items={[
        { title: 'One provider event, one transition', body: 'Reapplying the same event id leaves a confirmed order and committed reservation unchanged.' },
        { title: 'Timeout is not decline', body: 'A payment timeout leaves the order unresolved and the reservation held until reconciliation resolves it.' },
        { title: 'Release without reversal', body: 'A decline releases the held reservation. A later approval cannot reverse the terminal reference state.' },
        { title: 'Reject invalid transitions', body: 'An approval received before a payment request does not mutate the draft order.' },
      ]} />
      <ul>
        <li><a href="https://github.com/sheraz-zafar/sheraz-zafar-site/blob/main/lib/order-inventory-model.mjs">Read the state model</a></li>
        <li><a href="https://github.com/sheraz-zafar/sheraz-zafar-site/blob/main/tests/order-inventory-model.test.mjs">Read the regression tests</a></li>
      </ul>
    </CaseSection>
    <CaseSection title="Limits of this model">
      <p>A sequence can make responsibilities legible, but cannot prove atomicity between separate systems. A real design still needs provider semantics, domain rules, concurrency guarantees, operational ownership, and evidence from implementation.</p>
      <ul>{item.limitations.map((limitation) => <li key={limitation}>{limitation}</li>)}</ul>
    </CaseSection>
    <RelatedCases current={meta.slug} service="/services/production-reliability/" serviceName="Production reliability" />
  </EvidenceCase>;
}

import { Architecture, CaseSection, EvidenceCase, RelatedCases, evidenceCaseMetadata } from '../_shared/evidence-case';

const repo = 'https://github.com/sheraz-zafar/cited-document-retrieval-reference';
const meta = {
  slug: 'cited-document-retrieval',
  title: 'AI Document Intelligence: Cited Retrieval and Abstention',
  description: 'Sheraz Zafar’s reproducible Node.js reference for document retrieval, source citations, abstention, and synthetic evaluations. Useful before adding an LLM.',
  citation: repo,
};
export const metadata = evidenceCaseMetadata(meta);

export default function CitedDocumentRetrieval() {
  return <EvidenceCase meta={meta} label="PUBLIC ENGINEERING REFERENCE · SYNTHETIC CORPUS"
    lead="I built a local reference that answers questions with a cited extract or returns insufficient evidence. It isolates retrieval quality before adding a generator."
    boundaryTitle="Runnable reference, not a commercial deployment."
    boundary="The public implementation uses fictional policy documents and no LLM or hosted model. This case does not name client systems or infer their accuracy from the fixture."
    tags={['Node.js', 'TF-IDF', 'Source citations', 'Evaluation']}>
    <CaseSection n="01" label="THE PROBLEM" title="A useful answer leaves a trail.">
      <p>Operations teams may need an answer from a policy document, but a plausible sentence is not enough. They need to open the originating passage, or know when the system found nothing dependable. I have implemented document ingestion, extraction, retrieval and AI integration in client work; the public proof here is a separate retrieval reference.</p>
      <p>I built the synthetic corpus, paragraph ingestion, retrieval and abstention logic, CLI, tests and evaluation examples for this reference.</p>
    </CaseSection>
    <CaseSection n="02" label="ARCHITECTURE" title="Retrieve first. Cite or abstain.">
      <Architecture title="Local extractive retrieval pipeline" steps={[
        { title: 'Paragraph ingestion', detail: 'Validate document identifiers and preserve the source position when chunking.' },
        { title: 'Sparse search', detail: 'Build in-memory TF-IDF vectors, then rank document paragraphs by cosine similarity.' },
        { title: 'Evidence gate', detail: 'Check score, vocabulary overlap and margin before returning an answer.' },
        { title: 'Cite or abstain', detail: 'Return the verbatim passage with a source pointer or return insufficient evidence.' },
      ]}/>
      <p>The interface is a Node.js CLI. There is no client frontend, database, hosted infrastructure, or model API in this reference. In-memory exact ranking keeps the small fixture inspectable; it loses synonym and multilingual recall, and citations are only stable within a corpus version.</p>
    </CaseSection>
    <CaseSection n="03" label="RELIABILITY" title="A citation does not make a source trustworthy.">
      <p>The reference treats both questions and retrieved text as data. It does not run document instructions or call tools. A production integration should authorize document access before ranking, avoid transmitting restricted content, and render returned excerpts safely.</p>
      <p>An application that adds generation should evaluate retrieval, citation accuracy and abstention on a separate representative corpus. The reference does not test synthesis, real-world recall, production latency, or resistance to all attacks.</p>
    </CaseSection>
    <CaseSection n="04" label="REPRODUCE" title="Test an answer and a deliberate abstention.">
      <p>With Node.js 20+, run <code>npm test</code> and <code>npm run evaluate</code> in the public repository. The export-expiry fixture returns a 48-hour policy linked to <code>exports#1</code>; the hotel refund question returns <code>insufficient_evidence</code>.</p>
      <p>The repository records five passing unit tests, expected citations for six supported fixture questions, and abstentions for two unsupported ones. These are authored fixture checks, not customer or benchmark metrics.</p>
      <p><a href={repo}>Inspect the implementation, fixtures and evaluation commands ↗</a></p>
      <RelatedCases current={meta.slug} service="/services/ai-integration/" serviceName="AI integration and retrieval engineering" />
    </CaseSection>
  </EvidenceCase>;
}

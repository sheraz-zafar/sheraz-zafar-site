const modelSource = 'https://github.com/sheraz-zafar/sheraz-zafar-site/blob/84595f8bf5922f169992cd5d413163e98b52db1e';
const paymentEvidence = [
  { href: '/case-studies/order-inventory-consistency/', label: 'Read the payment and inventory consistency analysis' },
  { href: `${modelSource}/lib/order-inventory-model.mjs`, label: 'Inspect the public state model' },
  { href: `${modelSource}/tests/order-inventory-model.test.mjs`, label: 'Inspect the regression tests' },
];

export const services = {
  'product-engineering': {
    seoTitle: 'SaaS Product Engineer for Hire: Next.js & Node.js | Sheraz Zafar',
    seoDescription: 'Hire Sheraz Zafar to build or extend a SaaS product: React and Next.js interfaces, Node.js APIs, PostgreSQL and integrations. Remote contracts from Pakistan.',
    short: 'Build or extend a SaaS product: the interface, the API and the data behind one agreed workflow.',
    title: 'Product engineering for SaaS teams',
    summary: 'Senior product engineering across frontend, backend, APIs, data, and cloud delivery for teams building or extending SaaS products.',
    detail: 'Sheraz Zafar works across product requirements and implementation: mapping domain workflows, shaping application boundaries, delivering user-facing features, and accounting for integration and operational behavior.',
    fit: 'Useful when a team needs an experienced engineer to own a defined product area, extend an existing SaaS platform, or deliver a cross-layer workflow.',
    scope: ['Clarify the user workflow, product constraints, and the boundaries of the agreed feature.', 'Implement the selected frontend, backend, API, and data changes in the existing product.', 'Review edge cases and leave the feature understandable for the team taking it forward.'],
    deliverables: ['A written scope and implementation direction.', 'Agreed code changes with relevant validation notes.', 'A concise handover covering decisions, open risks, and next steps.'],
    boundary: 'Work is scoped to one agreed product area or feature. A broader rebuild, unrelated backlog items, or ongoing maintenance are separate scope unless agreed before work starts.',
    start: 'Start with paid technical discovery for an unclear workflow, or a scoped implementation when acceptance criteria are ready. Bring the user journey, current stack and release constraints.',
    expertise: 'For React and Next.js interfaces backed by TypeScript, Node.js or NestJS APIs and PostgreSQL, I can trace the workflow across the UI, API contracts and persisted state. Fit includes checkout, permissions and operational workflows where a change touches several layers.',
    evidenceNote: 'The POS case documents my frontend delivery for seven reporting screens while keeping shared backend responsibilities explicit. The logistics case documents quote extraction and comparison with a fictional worked example. The payment and inventory model is a separate illustration, not production validation.',
    evidence: [
      { href: '/case-studies/pos-saas-reporting/', label: 'Review the production POS reporting case study' },
      { href: '/case-studies/logistics-quote-comparison/', label: 'Review the logistics comparison case study' },
      ...paymentEvidence,
    ],
  },
  'ai-integration': {
    seoTitle: 'AI Integration & RAG Engineer for Hire | Sheraz Zafar',
    seoDescription: 'Hire Sheraz Zafar to add document extraction, cited retrieval (RAG) or AI workflows to an existing product. Independent engineer, remote contracts worldwide.',
    short: 'Add document extraction or cited search to a product you already run, with a clear answer for when evidence is missing.',
    title: 'AI integration and retrieval systems',
    summary: 'Practical AI product integration for document workflows, retrieval, extraction, and business applications.',
    detail: 'The work connects ingestion, parsing, metadata, retrieval, model calls, and product controls. The goal is a maintainable workflow with explicit boundaries, useful context, and human review where the product needs it.',
    fit: 'Useful when a product team needs to add document intelligence or retrieval to an existing application, or needs technical discovery before committing to an AI workflow.',
    scope: ['Map the input data, ingestion, retrieval, model, and user-facing steps for one agreed workflow.', 'Integrate the required AI or retrieval steps with the existing application boundaries.', 'Identify quality checks, failure behavior, and where human review is appropriate.'],
    deliverables: ['A bounded workflow design and integration plan.', 'Agreed implementation or technical discovery findings.', 'Validation examples, known limitations, and handover notes.'],
    boundary: 'Model output quality, vendor availability, and third-party usage costs depend on the selected providers and data. The work does not promise a particular accuracy, cost reduction, or business outcome.',
    start: 'Start with a paid feasibility review or scope one integration. Bring a permitted sample of your documents, representative questions and examples that should trigger human review or an insufficient-evidence response.',
    expertise: 'I help product teams add document search, cited answers or structured extraction to an existing application. A first slice can use a Python ingestion workflow, a searchable index with source metadata and an API connected to a Next.js review surface. Validate answer support, source visibility and missing-evidence behavior before expanding scope.',
    evidenceNote: 'The independent document retrieval reference ranks synthetic policy passages using sparse TF-IDF, returns verbatim answers with source citations, and abstains when evidence signals are weak. Its runnable tests and fixture evaluation show how these decisions can be checked. The Wildlife case study documents a separate computer-vision workflow.',
    evidence: [
      { href: 'https://github.com/sheraz-zafar/cited-document-retrieval-reference', label: 'Run the cited document retrieval reference on GitHub' },
      { href: '/case-studies/cited-document-retrieval/', label: 'Read the cited document retrieval case study' },
      { href: '/case-studies/wildlife-detection/', label: 'Read the computer-vision event processing case study' },
    ],
  },
  'production-reliability': {
    seoTitle: 'Production Reliability Engineer for Hire: Node.js & PostgreSQL | Sheraz Zafar',
    seoDescription: 'Hire Sheraz Zafar to trace and fix duplicate webhooks, stalled jobs, stale realtime state and fragile integrations. Independent engineer, remote worldwide.',
    short: 'Trace duplicate webhooks, stalled jobs and stale state to a cause, then fix the smallest safe thing.',
    title: 'Production reliability and systems engineering',
    summary: 'Engineering support for production workflows, distributed features, integrations, and reliability issues.',
    detail: 'Work starts by tracing state, ownership, retries, and failure paths across application boundaries. Improvements can span APIs, queues, realtime updates, data consistency, deployment, and operational handover.',
    fit: 'Useful when a system has hard-to-reproduce production behavior, brittle integrations, queue or realtime complexity, or needs a bounded reliability improvement.',
    scope: ['Trace the agreed failure or operational concern across relevant state, APIs, queues, integrations, and retries.', 'Separate confirmed behavior from assumptions and identify the smallest safe change.', 'Implement a bounded correction or provide a prioritized remediation plan.'],
    deliverables: ['A concise findings summary with evidence and remaining unknowns.', 'Agreed code or configuration changes, or a prioritized remediation plan.', 'Reproduction or validation steps and an operational handover note.'],
    boundary: 'Investigation is limited to the system areas and access agreed at the start. 24/7 incident response, uptime guarantees, and work outside the scoped issue require a separate agreement.',
    start: 'Start with a bounded production investigation or a scoped remediation. Bring a sanitized incident timeline, observed versus expected behavior and any relevant logs or traces.',
    expertise: 'I help engineering leads diagnose incidents such as duplicate webhook effects, stalled jobs, stale real-time state and mismatches between an API and its datastore. Relevant tools include Node.js, PostgreSQL, Redis, queues and event streams. I trace the state transitions and define an observable validation and rollback plan.',
    evidenceNote: 'The public reference keeps inventory reserved after a payment timeout while reconciliation resolves the unknown outcome. Its state model checks that duplicate callbacks and out-of-order events do not introduce invalid transitions. Provider behavior, database concurrency and production recovery are outside these tests. The separate realtime example reproduces a session recovery problem with synthetic traffic and does not claim a customer deployment.',
    evidence: [
      { href: '/case-studies/realtime-session-recovery/', label: 'Review the realtime session recovery example' },
      { href: 'https://github.com/sheraz-zafar/saas-reliability-reference', label: 'Run the synthetic SaaS Reliability Reference' },
      ...paymentEvidence,
    ],
  },
} as const;

export type ServiceKey = keyof typeof services;

export const serviceList = [
  { name: 'SaaS product engineering', href: '/services/product-engineering/', short: services['product-engineering'].short },
  { name: 'AI integration and retrieval', href: '/services/ai-integration/', short: services['ai-integration'].short },
  { name: 'Production reliability', href: '/services/production-reliability/', short: services['production-reliability'].short },
];

// Single source for public facts. The pages, the FAQ schema and the "ask" panel
// all read from here, so an answer can never say something the page does not.
// Keep this file free of imports: tests load it directly with Node.

export type LinkRef = { href: string; label: string };
export type Faq = { q: string; a: string; links?: LinkRef[] };
export type Project = {
  name: string;
  kind: 'delivery' | 'public';
  status: string;
  summary: string;
  contribution: string;
  stack: string;
  href?: string;
};

export const projects: Project[] = [
  {
    name: 'Logistics quote comparison', kind: 'delivery', status: 'Client delivery, anonymized',
    summary: 'A workflow for reading PDF and spreadsheet quotes and comparing logistics options on a like-for-like basis.',
    contribution: 'I built the extraction and deterministic comparison features inside the client’s web application.',
    stack: 'Web application, PDF and Excel ingestion, AI-assisted extraction', href: '/case-studies/logistics-quote-comparison/',
  },
  {
    name: 'Reporting for a multi-location POS', kind: 'delivery', status: 'Production frontend, anonymized',
    summary: 'Seven admin reporting screens with filters and CSV exports in a production point-of-sale platform.',
    contribution: 'I owned the frontend delivery. The reporting backend and source data were shared team work.',
    stack: 'React, reporting APIs, CSV exports', href: '/case-studies/pos-saas-reporting/',
  },
  {
    name: 'Partner operations portal', kind: 'delivery', status: 'Product delivery, details withheld',
    summary: 'Partner onboarding, role-based access, knowledge resources, support workflows and admin screens.',
    contribution: 'I coordinated implementation decisions and delivery quality while contributing to the product workflow.',
    stack: 'Next.js, APIs, role-based access control',
  },
  {
    name: 'AI knowledge systems', kind: 'delivery', status: 'Client work, details withheld',
    summary: 'Document workflows that turn PDFs and business files into structured, searchable context.',
    contribution: 'I implemented ingestion, extraction, retrieval and AI integrations across existing products and client systems.',
    stack: 'Python, LangChain, Pinecone, OpenAI, RAG',
  },
  {
    name: 'Realtime session recovery', kind: 'public', status: 'Open-source lab',
    summary: 'A WebSocket client that refreshes an expired token, reconnects, and waits until the right session is accepted.',
    contribution: 'I built the simulation, state reducer, status indicators and tests.',
    stack: 'TypeScript, WebSocket sessions, recovery tests', href: '/case-studies/realtime-session-recovery/',
  },
  {
    name: 'Cited document retrieval', kind: 'public', status: 'Open-source reference',
    summary: 'Answers questions with a passage and its source, or says there is not enough evidence.',
    contribution: 'I built the corpus, ingestion, retrieval and abstention logic, CLI, tests and evaluation examples.',
    stack: 'Node.js, TF-IDF, source citations', href: '/case-studies/cited-document-retrieval/',
  },
  {
    name: 'SaaS reliability reference', kind: 'public', status: 'Synthetic reference on GitHub',
    summary: 'A runnable multi-tenant workspace for checking tenant boundaries, roles, duplicate billing callbacks and job recovery.',
    contribution: 'I built it as a public reference. It is not a commercial deployment.',
    stack: 'Next.js, PostgreSQL', href: 'https://github.com/sheraz-zafar/saas-reliability-reference',
  },
  {
    name: 'Wildlife detection pipeline', kind: 'public', status: 'Implemented prototype',
    summary: 'Turns camera detections into recorded events a person can review. Production deployment is not claimed.',
    contribution: 'I built the camera, detection, deduplication, recording, storage, notification, API and dashboard components.',
    stack: 'YOLO, FastAPI, Next.js, SQLite, Docker', href: '/case-studies/wildlife-detection/',
  },
  {
    name: 'Payment and inventory consistency', kind: 'public', status: 'Interactive analysis',
    summary: 'Explore what should happen when a payment callback is late or repeated while the last item is reserved.',
    contribution: 'I wrote the analysis and a small tested state model. It is illustrative, not a client system.',
    stack: 'State modelling, idempotency, reconciliation', href: '/case-studies/order-inventory-consistency/',
  },
];

export const journey = [
  { dates: '2021 to present', company: 'Independent client work', role: 'Product & Systems Engineer', body: 'Remote engagements spanning SaaS, AI workflows, data integrations, automation and product delivery. These overlap with the jobs below and are not counted as extra years.' },
  { dates: 'Nov 2024 to Nov 2026', company: 'Epicmetry', role: 'Senior Full-Stack Engineer', body: 'Enterprise partner operations, camera-monitoring interfaces, a multilingual sports frontend and operational reporting.' },
  { dates: 'Oct 2023 to Apr 2025', company: 'Voho Ltd', role: 'Full-Stack AI Engineer', body: 'AI-integrated SaaS, document intelligence, retrieval workflows, communication integrations and realtime product features.' },
  { dates: '2022 to 2023', company: 'Playeon', role: 'Full-Stack Developer', body: 'Production web applications, frontend and backend features, API integrations and database-backed product workflows.' },
];

export const capabilities = [
  { name: 'Frontend and product', items: 'React, Next.js, TypeScript, multi-tenant product interfaces, admin and reporting tools' },
  { name: 'Backend and APIs', items: 'Node.js, NestJS, Laravel and PHP, Python and Django, FastAPI, REST APIs, third-party integrations' },
  { name: 'AI and retrieval', items: 'OpenAI APIs, LangChain, Pinecone, RAG, document extraction, agent workflows' },
  { name: 'Realtime and queues', items: 'WebSockets, Socket.IO, WebRTC, SSE, Redis Pub/Sub, job queues, webhooks' },
  { name: 'Data', items: 'PostgreSQL, MongoDB, Redis, Prisma, TypeORM, relational modelling' },
  { name: 'Cloud and operations', items: 'Docker, Linux, Nginx, AWS, Azure, deployment pipelines, production debugging' },
  { name: 'Also used', items: 'Go and Rust for backend work; Kotlin, React Native and Flutter for mobile' },
];

export const faqs: Faq[] = [
  {
    q: 'What does Sheraz Zafar build?',
    a: 'Sheraz designs and builds SaaS workflows that cross the UI, API and database. His work includes role-based tools, integrations, backend services and real-time session recovery.',
    links: [{ href: '/services/product-engineering/', label: 'SaaS product engineering' }, { href: '/case-studies/', label: 'All work' }],
  },
  {
    q: 'Can founders and CTOs hire Sheraz as an independent remote contractor?',
    a: 'Yes. Founders and CTOs can hire Sheraz directly for selected remote contracts worldwide. He works independently from Pakistan and confirms availability, time-zone overlap and scope before accepting a project.',
    links: [{ href: '/hire/', label: 'How to hire Sheraz' }],
  },
  {
    q: 'Does Sheraz Zafar work with remote teams?',
    a: 'Yes. Sheraz is based in Pakistan and works remotely with teams worldwide. A project can start with paid technical discovery, a defined feature or a focused production investigation.',
  },
  {
    q: 'What engineering work has Sheraz personally owned?',
    a: 'Sheraz delivered logistics extraction and comparison features and owned frontend delivery for seven production reporting screens. The reporting backend and source data were shared team work.',
    links: [{ href: '/case-studies/logistics-quote-comparison/', label: 'Logistics case study' }, { href: '/case-studies/pos-saas-reporting/', label: 'POS reporting case study' }],
  },
  {
    q: 'Can Sheraz build and maintain a SaaS product?',
    a: 'Yes. He takes on scoped SaaS builds and ongoing maintenance, including workflow design, React and Next.js interfaces, Node.js APIs, integrations and production troubleshooting.',
    links: [{ href: '/services/', label: 'Services' }],
  },
  {
    q: 'What AI and backend systems does Sheraz work on?',
    a: 'His AI work includes document ingestion, extraction and retrieval (RAG) inside existing products. On the backend he builds APIs, integrations and real-time session recovery.',
    links: [{ href: '/services/ai-integration/', label: 'AI integration' }],
  },
  {
    q: 'Which technologies does he use?',
    a: 'His project experience includes React, Next.js, TypeScript, Node.js, NestJS, Laravel and PHP, Python and Django, PostgreSQL, MongoDB, Redis, Docker, cloud platforms, and applied AI tools such as LangChain and Pinecone.',
    links: [{ href: '/about/#skills', label: 'Full skills list' }],
  },
  {
    q: 'How does Sheraz approach product design?',
    a: 'He maps what users and operators need to do, makes complex states clear in the interface, and builds the backend and recovery behavior to support the workflow. His background is engineering and implementation, not standalone visual design.',
  },
  {
    q: 'How are cost and timing agreed?',
    a: 'Scope, timing and budget are discussed directly by email and agreed before any work begins. Sending a budget range or timeline with your first message is optional.',
    links: [{ href: '/hire/#project-inquiry', label: 'Send a project brief' }],
  },
  {
    q: 'Are the case studies client deployments?',
    a: 'Some are. Every entry is labelled as client delivery, open source, prototype or analysis. Client names and private details are left out.',
  },
];

export const askExamples = [
  'Has he worked with Laravel?',
  'What did he own on the POS project?',
  'Can I hire him directly?',
  'Does he know COBOL?',
];

export const hireFaqs: Faq[] = [
  { q: 'Can I hire Sheraz as a freelance Next.js or Node.js developer?', a: 'Yes. Sheraz takes freelance and contract work directly, mainly with Next.js, React, TypeScript, Node.js and PostgreSQL. He also has a Fiverr profile with client reviews.' },
  { q: 'Can he join an existing codebase?', a: 'Yes. He works inside existing products: adding a feature, connecting an integration, or fixing a production problem without a rewrite.' },
  { q: 'What if the problem is still unclear?', a: 'Start with paid technical discovery. You get a workflow map, the main risks and a proposed first implementation, and you can decide what to build after that.' },
  { q: 'What does Sheraz need to get started?', a: 'A short description of the problem, your current stack and what a useful first result looks like. Do not send credentials or private customer data in the first message.' },
];

export const serviceFaqs: Record<string, Faq[]> = {
  'product-engineering': [
    { q: 'Can you extend our SaaS product without rewriting it?', a: 'Yes. I work inside the existing product and scope the change to one agreed area. A broader rebuild is a separate decision with its own scope.' },
    { q: 'Do you handle both frontend and backend?', a: 'Yes. I work across React and Next.js interfaces, Node.js or NestJS APIs and PostgreSQL, so one person can follow the workflow from the screen to the stored data.' },
    { q: 'What do we have at the end?', a: 'The agreed code changes, validation notes, and a short handover covering decisions, open risks and next steps.' },
  ],
  'ai-integration': [
    { q: 'Can you add RAG to an application we already run?', a: 'Yes. A first slice can be a Python ingestion workflow, a searchable index that keeps source metadata, and an API connected to a review screen in your product.' },
    { q: 'How do you stop the system from making up answers?', a: 'No setup removes that risk completely. I design for it: answers link to their source, weak evidence returns “insufficient evidence”, and uncertain cases go to a person.' },
    { q: 'Do you guarantee a level of accuracy?', a: 'No. Accuracy depends on your documents and the model provider. We agree on test questions first, then measure against them.' },
  ],
  'production-reliability': [
    { q: 'What kinds of production problems do you fix?', a: 'Duplicate webhook effects, stalled background jobs, stale realtime state, fragile integrations, and mismatches between an API and its database.' },
    { q: 'Do you provide 24/7 on-call support?', a: 'No. I take on focused investigations and fixes. Round-the-clock incident response and uptime guarantees are not part of the standard scope.' },
    { q: 'What should we send first?', a: 'A cleaned-up incident timeline, what you expected, what happened instead, and any relevant logs or traces with private data removed.' },
  ],
};

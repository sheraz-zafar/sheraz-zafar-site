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
    name: 'Fairmark, property valuation platform', kind: 'delivery', status: 'Client delivery, name changed',
    summary: 'Property search and valuation from comparable sales, built to stay sensible when the outside data is old or missing.',
    contribution: 'I built the comparable-sale filtering, the valuation rules, stale-record handling, caching and request deduplication.',
    stack: 'PostgreSQL, caching, external property data API', href: '/case-studies/property-valuation-platform/',
  },
  {
    name: 'Tickline, live market dashboard', kind: 'delivery', status: 'Client delivery, name changed',
    summary: 'One live price feed shown in several places on a dashboard, without the numbers drifting apart.',
    contribution: 'I built the shared price state, WebSocket reconnection, watchlist fixes and the loading, error and fallback states.',
    stack: 'WebSockets, external market data, responsive web dashboard', href: '/case-studies/live-market-dashboard/',
  },
  {
    name: 'Keyshelf, digital key delivery', kind: 'delivery', status: 'Client MVP, name changed',
    summary: 'An order arrives by webhook and gets one digital key from stock. The hard rule is that no key goes out twice.',
    contribution: 'I built the backend, webhook intake and admin dashboard, and deployed them to a server.',
    stack: 'NestJS, Next.js, PostgreSQL, WebSockets, webhooks', href: '/case-studies/digital-key-delivery/',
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
    name: 'Infrastructure monitoring', kind: 'delivery', status: 'Initial build, details withheld',
    summary: 'A first version of VPS monitoring with host heartbeats, status alerts and an operator dashboard.',
    contribution: 'I built the system and traced rejected telemetry to a mismatch between agent payloads and API validation.',
    stack: 'Monitoring agents, telemetry API, operator dashboard',
  },
  {
    name: 'AI-moderated group rooms', kind: 'delivery', status: 'Product contribution, details withheld',
    summary: 'Onboarding and live sessions for a group communication product with an AI moderator.',
    contribution: 'I contributed to the application flow for joining and taking part in live rooms.',
    stack: 'WebRTC, Socket.IO',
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
    name: 'Reliability Field Labs', kind: 'public', status: 'Open source on GitHub',
    summary: 'Small tested programs for failures that show up after launch: overload, replayed events, unsaved drafts and late replies.',
    contribution: 'I maintain the code and tests in Go, Rust, Kotlin, React Native and Flutter. They use synthetic data, not client code.',
    stack: 'Go, Rust, Kotlin, React Native, Flutter', href: 'https://github.com/sheraz-zafar/reliability-field-labs',
  },
  {
    name: 'Webhook Replay Lab', kind: 'public', status: 'Open source on GitHub',
    summary: 'Replays duplicate and out-of-order webhooks in the browser, so you can see which ones should change anything.',
    contribution: 'I maintain the lab and its tests. It runs in memory and is not a payment system.',
    stack: 'Rust, WebAssembly', href: 'https://github.com/sheraz-zafar/webhook-replay-lab',
  },
  {
    name: 'Payment and inventory consistency', kind: 'public', status: 'Interactive analysis',
    summary: 'Explore what should happen when a payment callback is late or repeated while the last item is reserved.',
    contribution: 'I wrote the analysis and a small tested state model. It is illustrative, not a client system.',
    stack: 'State modelling, idempotency, reconciliation', href: '/case-studies/order-inventory-consistency/',
  },
];

export type Job = { dates: string; company: string; role: string; body: string; points: string[] };

// Resume of December 2026, plus the later move from Epicmetry to Airmob.
export const journey: Job[] = [
  { dates: 'Nov 2026 to present', company: 'Airmob', role: 'Team Lead (contract)', body: 'Leads the engineering team across projects. The Epicmetry team moved to Airmob, a company in the same group, and Sheraz continued as team lead.', points: [] },
  { dates: 'Nov 2024 to Nov 2026', company: 'Epicmetry', role: 'Senior Full-Stack Engineer, then Team Lead', body: 'Promoted to Team Lead. Work covered multiple projects, including an enterprise partner portal, camera monitoring, a football fan product and operational reporting.', points: [
    'Coordinated delivery of an enterprise partner portal. Implemented role-based navigation, authenticated partner profiles, signed image uploads and content administration; verified builds and supported handover.',
    'Built camera registration and monitoring interfaces. Integrated detection webhooks so operators could review events in the monitoring UI.',
    'Owned web frontend delivery for a football fan product, including multilingual admin features and coordination with the mobile developer.',
    'Delivered seven operational reports with filters, drill-down and CSV export. Traced mismatched totals across source systems and tested reconciliation across date boundaries.',
  ] },
  { dates: 'Oct 2023 to Apr 2025', company: 'Voho Ltd', role: 'Full-Stack AI Engineer', body: 'AI voice-assistant management, call workflows and question answering across PDF documents with page-level citations.', points: [
    'Built AI voice-assistant management and call workflows, integrating Vapi and Ultravox with telephony providers including Twilio, Vonage and Telnyx.',
    'Implemented PDF ingestion and cross-document question answering with LangChain and Pinecone, returning page-level citations. Worked on backend services, admin tools and deployments.',
  ] },
  { dates: '2022 to 2023', company: 'Playeon', role: 'Full-Stack Developer', body: 'Features for an OTT video service across the viewer app, admin panel and Express APIs.', points: [
    'Worked on authentication, content management and playback, including resuming a video from the last watched position.',
  ] },
  { dates: '2021 to present', company: 'Independent client work', role: 'Full-Stack & Systems Engineer', body: 'Custom systems for direct and marketplace clients. This overlaps with the jobs above and is not counted as extra years.', points: [
    'Scoped and delivered client systems from architecture and milestones through deployment, troubleshooting and handover.',
  ] },
];

export const education = [
  { degree: 'Bachelor of Science in Computer Science', school: 'Preston University', year: '2020' },
];

export const capabilities = [
  { name: 'Frontend and product', items: 'React, Next.js, TypeScript, JavaScript, multi-tenant product interfaces, admin and reporting tools' },
  { name: 'Backend and APIs', items: 'Node.js, NestJS, Express, Laravel and PHP, Python and Django, FastAPI, REST APIs, third-party integrations' },
  { name: 'AI, voice and vision', items: 'OpenAI APIs, LangChain, Pinecone, RAG, document extraction, Vapi, Ultravox, YOLO, FFmpeg' },
  { name: 'Realtime and queues', items: 'WebSockets, Socket.IO, WebRTC, SSE, Redis Pub/Sub, background jobs, webhooks, Twilio, Vonage, Telnyx' },
  { name: 'Data', items: 'PostgreSQL, MySQL, MongoDB, Redis, Prisma, TypeORM, relational modelling' },
  { name: 'Cloud and operations', items: 'Docker, Linux, Nginx, AWS, Azure, CI/CD, production debugging' },
  { name: 'Also used', items: 'Go and Rust for backend work; Kotlin, React Native and Flutter for mobile' },
];

// Counted order by order in December 2026. Orders are not separate projects:
// several are milestones of one product.
export const trackRecord = '52 completed Fiverr orders for 18 clients. 11 of them ordered again.';

export const faqs: Faq[] = [
  {
    q: 'Who is Sheraz Zafar?',
    a: 'Sheraz Zafar is a senior full-stack and systems engineer and team lead based in Pakistan, with 5+ years of experience. He works remotely with companies worldwide.',
    links: [{ href: '/about/', label: 'About Sheraz Zafar' }],
  },
  {
    q: 'What does Sheraz Zafar build?',
    a: 'Whole systems. Sheraz builds web apps, SaaS products, mobile apps, backends, AI and voice assistants, computer vision, realtime features and the cloud setup that runs them.',
    links: [{ href: '/services/product-engineering/', label: 'SaaS product engineering' }, { href: '/case-studies/', label: 'All work' }],
  },
  {
    q: 'Can I hire Sheraz for a full-time remote job or a contract?',
    a: 'Yes, both. Sheraz is available for full-time remote jobs and for remote contracts, with companies anywhere in the world. You can hire Sheraz directly as an employee or as an independent contractor.',
    links: [{ href: '/hire/', label: 'How to hire Sheraz' }],
  },
  {
    q: 'Does Sheraz Zafar work with remote teams?',
    a: 'Yes. Sheraz is based in Pakistan and works remotely with teams worldwide. He is open to full-time remote roles, and contract projects can start with paid discovery, a defined feature or a production investigation.',
  },
  {
    q: 'What engineering work has Sheraz personally owned?',
    a: 'Sheraz delivered logistics extraction and comparison features and owned frontend delivery for seven production reporting screens. The reporting backend and source data were shared team work.',
    links: [{ href: '/case-studies/logistics-quote-comparison/', label: 'Logistics case study' }, { href: '/case-studies/pos-saas-reporting/', label: 'POS reporting case study' }],
  },
  {
    q: 'Does Sheraz have team lead experience?',
    a: 'Yes. Sheraz is Team Lead at Airmob on contract. He was promoted to Team Lead at Epicmetry, a company in the same group, where he also delivered frontend and integration work himself.',
    links: [{ href: '/about/#experience', label: 'Work history' }],
  },
  {
    q: 'How many clients has Sheraz worked with on Fiverr?',
    a: 'By December 2026 Sheraz had completed 52 Fiverr orders for 18 clients, and 11 of those clients came back and ordered again. Some orders are milestones of the same project. His other jobs and contracts are not in this count.',
    links: [{ href: 'https://www.fiverr.com/sherazzafar176', label: 'Fiverr profile and reviews' }],
  },
  {
    q: 'Can Sheraz build and maintain a SaaS product?',
    a: 'Yes. He takes on scoped SaaS builds and ongoing maintenance, including workflow design, React and Next.js interfaces, Node.js APIs, integrations and production troubleshooting.',
    links: [{ href: '/services/', label: 'Services' }],
  },
  {
    q: 'What AI and backend systems does Sheraz work on?',
    a: 'His AI work includes voice assistants connected to phone providers, and document extraction and retrieval (RAG) with page-level citations. On the backend he builds APIs, integrations and real-time session recovery.',
    links: [{ href: '/services/ai-integration/', label: 'AI integration' }],
  },
  {
    q: 'Which technologies does he use?',
    a: 'His project experience includes React, Next.js, TypeScript, Node.js, NestJS, Laravel and PHP, Python and Django, PostgreSQL, MongoDB, Redis, Docker, cloud platforms, and applied AI tools such as LangChain and Pinecone.',
    links: [{ href: '/about/#skills', label: 'Full skills list' }],
  },
  {
    q: 'What if my project uses a language or tool that is not listed?',
    a: 'Send it anyway. Sheraz takes on unfamiliar stacks and older codebases, and tells you up front how he would get productive and what he would need from your team.',
    links: [{ href: '/expertise/', label: 'Languages, frameworks and tools' }],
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
  'Is he open to full-time roles?',
  'Has he led a team?',
];

export const hireFaqs: Faq[] = [
  { q: 'Is Sheraz open to full-time remote jobs?', a: 'Yes. He is available for full-time remote roles with companies anywhere in the world, as well as remote contracts. Send the role, the team’s time zone and the hiring steps by email or through the form on this page.' },
  { q: 'What roles fit Sheraz best?', a: 'Senior full-stack engineer, team lead, backend or systems engineer, and AI integration engineer. He currently works as a team lead.' },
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
    { q: 'Are you a freelance SaaS developer or an agency?', a: 'I’m one engineer, not an agency. I’m based in Pakistan and take SaaS work remotely as a freelance contract, or join a team as a full-time remote engineer.' },
    { q: 'Which SaaS features have you built?', a: 'Reporting screens with filters and CSV exports for a point-of-sale platform, a partner portal with role-based access, and property search with valuations. The case studies say exactly which parts were mine.' },
  ],
  'ai-integration': [
    { q: 'Can you add RAG to an application we already run?', a: 'Yes. A first slice can be a Python ingestion workflow, a searchable index that keeps source metadata, and an API connected to a review screen in your product.' },
    { q: 'How do you stop the system from making up answers?', a: 'No setup removes that risk completely. I design for it: answers link to their source, weak evidence returns “insufficient evidence”, and uncertain cases go to a person.' },
    { q: 'Do you guarantee a level of accuracy?', a: 'No. Accuracy depends on your documents and the model provider. We agree on test questions first, then measure against them.' },
    { q: 'Can I hire you as a freelance RAG developer?', a: 'Yes. I’m based in Pakistan and take AI integration work remotely, as a freelance contract or in a full-time role. A small first project is one document type and one set of test questions.' },
    { q: 'Have you built document AI before?', a: 'Yes. At Voho Ltd I worked on question answering across PDF documents with page-level citations. For a logistics client I built quote extraction from PDFs and spreadsheets.' },
  ],
  'backend-development': [
    { q: 'Which backend languages does Sheraz work in?', a: 'TypeScript and JavaScript on Node.js, Python and PHP are his main backend languages. He also works in Go and Rust.' },
    { q: 'Can you take over a backend another developer left?', a: 'Yes. I start by getting it running, mapping what it does and writing down the risks. Then we agree the first change.' },
    { q: 'Can you connect our systems to a third-party API?', a: 'Yes. I build the integration with retries, duplicate protection and logs, so a provider problem does not quietly corrupt your data.' },
    { q: 'Are you available as a freelance or full-time backend developer?', a: 'Both. I’m based in Pakistan and work remotely, on freelance contracts for a defined API or integration, or as a full-time backend engineer in your team.' },
    { q: 'Can I read your backend code before hiring you?', a: 'Yes. My GitHub has a multi-tenant SaaS reference in Next.js and PostgreSQL, and small tested examples in Go, Rust and Django.' },
  ],
  'voice-ai': [
    { q: 'Which voice AI platforms have you used?', a: 'Vapi and Ultravox, connected to Twilio, Vonage and Telnyx phone services.' },
    { q: 'Can the assistant hand a call to a person?', a: 'Yes. When to hand over is part of the call design, and it is one of the first things we agree.' },
    { q: 'Can it use our own data and bookings?', a: 'Yes, if your system has an API or a database we can reach safely. I limit the assistant to the specific actions you approve.' },
    { q: 'Can I hire you as a freelance Vapi or Ultravox developer?', a: 'Yes. I’m based in Pakistan and take voice AI work remotely, as a freelance contract or a full-time role. A good first project is one call type on a test number.' },
    { q: 'Do you build the dashboard too, or only the voice agent?', a: 'Both. I build the assistant settings, call records and review screens, along with the API that connects the assistant to your business data.' },
  ],
  'realtime-systems': [
    { q: 'Should we use WebSockets or WebRTC?', a: 'Use WebSockets for messages, status and live data. Use WebRTC for audio and video between people. Many products need both.' },
    { q: 'Why do users see “connected” when nothing updates?', a: 'Usually the socket reopened but the session behind it expired. The client has to refresh the session and wait until the server accepts it before showing “connected”.' },
    { q: 'Can you add live features to our current app?', a: 'Yes. I can add a realtime layer beside your existing API without rebuilding the product.' },
    { q: 'Can I hire you as a freelance WebSocket or WebRTC developer?', a: 'Yes. I’m based in Pakistan and take realtime work remotely, as a freelance contract for one live feature or as a full-time engineer in your team.' },
    { q: 'What realtime products have you worked on?', a: 'A live market dashboard fed by WebSockets, and joining and live-room flows for an AI-moderated group product using WebRTC and Socket.IO.' },
  ],
  'computer-vision': [
    { q: 'Can you work with our existing cameras?', a: 'Usually, if they provide a standard video stream. I check a sample feed before we commit to a plan.' },
    { q: 'Does it have to run in the cloud?', a: 'No. Detection can run on a small device near the camera, on your server or in the cloud. The choice depends on bandwidth, cost and privacy.' },
    { q: 'How accurate will it be?', a: 'That depends on your cameras, light and subject. I measure it on your footage early, so you can decide with real numbers.' },
    { q: 'Can I hire you remotely for a camera project?', a: 'Yes. I’m based in Pakistan and work remotely, as a freelance contract or full-time. I need sample footage or a test stream, and someone on site for the physical camera setup.' },
    { q: 'Do you train models or build the software around them?', a: 'Mostly the software around them: camera registration, detection events, alerts and the operator dashboard. If your footage needs a custom model, we scope that as its own step.' },
  ],
  'mobile-apps': [
    { q: 'Should we choose React Native or Flutter?', a: 'React Native is a good fit when your team already uses React. Flutter is a good fit for a highly custom interface on both platforms. I recommend one after seeing the product.' },
    { q: 'Can you build the backend for our app too?', a: 'Yes. The API, admin panel and data model can be part of the same project.' },
    { q: 'Do you publish to the app stores?', a: 'I prepare the builds and help with the release. The store accounts stay in your name.' },
    { q: 'Can I hire you as a freelance mobile app developer?', a: 'Yes. I’m based in Pakistan and work remotely, as a freelance contract or full-time. I fit best when the app also needs a backend, an admin panel or an AI feature.' },
    { q: 'Can I see your mobile code?', a: 'Yes. My GitHub has small tested examples in React Native, Flutter and Kotlin, covering late search replies, unsaved drafts and quantity repair.' },
  ],
  'cloud-devops': [
    { q: 'Do you work with AWS and Azure?', a: 'Yes, both, along with plain Linux servers and Docker.' },
    { q: 'Can you set up automatic deployments?', a: 'Yes. I set up a pipeline that builds, tests and releases your application, with a clear way to roll back.' },
    { q: 'Can you find out why our server keeps failing?', a: 'Yes. I start with logs, metrics and recent changes, then fix the cause and add an alert for it.' },
    { q: 'Can I hire you as a freelance DevOps engineer?', a: 'Yes. I’m based in Pakistan and work remotely, as a freelance contract for a pipeline, migration or monitoring setup, or full-time in a role that mixes development and infrastructure.' },
    { q: 'Do you need full access to our cloud account?', a: 'No. I work with the smallest access the task needs, in your own account, and you can remove it when the work is done.' },
  ],
  'production-reliability': [
    { q: 'What kinds of production problems do you fix?', a: 'Duplicate webhook effects, stalled background jobs, stale realtime state, fragile integrations, and mismatches between an API and its database.' },
    { q: 'Do you provide 24/7 on-call support?', a: 'No. I take on focused investigations and fixes. Round-the-clock incident response and uptime guarantees are not part of the standard scope.' },
    { q: 'What should we send first?', a: 'A cleaned-up incident timeline, what you expected, what happened instead, and any relevant logs or traces with private data removed.' },
    { q: 'Can I hire you for a single production bug?', a: 'Yes. One bounded investigation is a normal freelance contract. I work remotely from Pakistan, and you get the cause, the fix or a plan, and what is still unknown.' },
    { q: 'How can I check that you understand webhook and queue failures?', a: 'Run my public code. The SaaS Reliability Reference and the Webhook Replay Lab on GitHub reproduce duplicate callbacks, late events and job recovery with tests.' },
  ],
};

export const fullTimeFaqs: Faq[] = [
  { q: 'Is Sheraz available for a full-time remote job now?', a: 'He is open to full-time remote offers from companies in any country. Ask for his current notice period when you write.' },
  { q: 'Which job titles match his experience?', a: 'Senior Full-Stack Engineer, Team Lead, Senior Backend Engineer, AI Engineer, Software Architect on a hands-on team, and Founding Engineer.' },
  { q: 'Can he work in our time zone?', a: 'He works from Pakistan (UTC+5), which overlaps with the Gulf, Europe and the UK during their working day. Overlap with the Americas is agreed before he starts.' },
  { q: 'How can a company in another country hire him?', a: 'Common options are an independent contractor agreement or an employer-of-record service. Your legal team can decide which one suits your country.' },
];

export type Tech = { name: string; use: string; seen?: LinkRef };
const cv = (label: string): LinkRef => ({ href: '/about/#experience', label });

// `seen` points to where the work is described. No `seen` means the skill is on
// the resume without a public example, and the page says so.
export const expertise: { group: string; items: Tech[] }[] = [
  { group: 'Programming languages', items: [
    { name: 'TypeScript and JavaScript', use: 'Web apps, APIs, realtime clients and tooling', seen: { href: '/case-studies/realtime-session-recovery/', label: 'Realtime recovery lab' } },
    { name: 'Python', use: 'AI pipelines, document extraction, computer vision, APIs', seen: { href: 'https://github.com/sheraz-zafar/voice-turn-lab', label: 'Voice Turn Lab on GitHub' } },
    { name: 'PHP', use: 'Laravel applications and existing business systems' },
    { name: 'Go', use: 'Small, fast backend services', seen: { href: 'https://github.com/sheraz-zafar/reliability-field-labs/blob/main/gate.go', label: 'Go overload control on GitHub' } },
    { name: 'Rust', use: 'Backend work where memory safety and speed matter', seen: { href: 'https://github.com/sheraz-zafar/webhook-replay-lab', label: 'Rust Webhook Replay Lab' } },
    { name: 'Kotlin', use: 'Native Android', seen: { href: 'https://github.com/sheraz-zafar/reliability-field-labs/blob/main/DraftSync.kt', label: 'Kotlin draft sync on GitHub' } },
    { name: 'Java', use: 'Concurrency and Java 21 virtual threads', seen: { href: 'https://github.com/sheraz-zafar/java-virtual-thread-admission-lab', label: 'Java Virtual Thread Lab' } },
  ] },
  { group: 'Web and mobile', items: [
    { name: 'React and Next.js', use: 'Products, admin panels, reporting and this website', seen: { href: '/case-studies/pos-saas-reporting/', label: 'POS reporting' } },
    { name: 'React Native', use: 'iOS and Android apps for teams that know React', seen: { href: 'https://github.com/sheraz-zafar/reliability-field-labs/blob/main/SearchScreen.tsx', label: 'React Native search on GitHub' } },
    { name: 'Flutter', use: 'Custom interfaces shared across iOS and Android', seen: { href: 'https://github.com/sheraz-zafar/reliability-field-labs/blob/main/QuantityRepair.dart', label: 'Flutter optimistic updates on GitHub' } },
  ] },
  { group: 'Backend frameworks', items: [
    { name: 'Node.js and Express', use: 'APIs, integrations and background jobs', seen: cv('Playeon video service') },
    { name: 'NestJS', use: 'Structured, multi-tenant backends', seen: { href: '/case-studies/digital-key-delivery/', label: 'Digital key delivery' } },
    { name: 'Django and FastAPI', use: 'Python products and AI services', seen: { href: 'https://github.com/sheraz-zafar/reliability-field-labs/tree/main/django-outbox-lab', label: 'Django outbox lab on GitHub' } },
    { name: 'Laravel', use: 'PHP products, admin systems and APIs' },
  ] },
  { group: 'AI, voice and vision', items: [
    { name: 'OpenAI APIs and LangChain', use: 'Extraction, assistants and document questions', seen: cv('Voho Ltd') },
    { name: 'RAG and Pinecone', use: 'Search and answers that cite the page they came from', seen: { href: '/case-studies/cited-document-retrieval/', label: 'Cited retrieval' } },
    { name: 'Vapi and Ultravox', use: 'AI voice assistants for phone calls', seen: cv('Voho Ltd') },
    { name: 'YOLO', use: 'Object detection and tracking from cameras' },
    { name: 'FFmpeg', use: 'Video and audio processing' },
  ] },
  { group: 'Data and realtime', items: [
    { name: 'PostgreSQL', use: 'The default database for products with real rules', seen: { href: 'https://github.com/sheraz-zafar/saas-reliability-reference', label: 'SaaS reference on GitHub' } },
    { name: 'MySQL and MongoDB', use: 'Existing systems and document-shaped data' },
    { name: 'Redis', use: 'Caching, queues and live event fan-out' },
    { name: 'WebSockets, Socket.IO and WebRTC', use: 'Chat, live rooms, calls and dashboards', seen: { href: '/case-studies/realtime-session-recovery/', label: 'Realtime recovery lab' } },
    { name: 'Twilio, Vonage and Telnyx', use: 'Phone numbers, calls and telephony workflows', seen: cv('Voho Ltd') },
  ] },
  { group: 'Cloud and hardware', items: [
    { name: 'AWS and Azure', use: 'Hosting, storage and deployment' },
    { name: 'Docker, Linux and CI/CD', use: 'Repeatable builds, releases and handovers' },
    { name: 'Raspberry Pi', use: 'Cameras and motors controlled by software' },
  ] },
];

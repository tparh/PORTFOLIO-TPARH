export interface FocusArea {
  title: string;
  description: string;
  tag: string;
  icon: 'server' | 'cpu' | 'sparkles' | 'activity';
}

export interface ExperienceItem {
  role: string;
  organization: string;
  subline: string;
  location: string;
  period: string;
  duration: string;
  bullets: string[];
  tags: string[];
  certificateUrl?: string;
  certificateId?: string;
}

export interface ProjectDiagram {
  label: string;
  src: string;
  caption: string;
}

export interface ProjectSpec {
  label: string;
  value: string;
  badge?: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  year: string;
  badge?: string;
  featured?: boolean;
  architectureType: string;
  summary: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  specs: ProjectSpec[];
  tech: string[];
  githubUrl: string;
  diagrams?: ProjectDiagram[];
}

export interface SkillGroup {
  id: string;
  index: string;
  category: string;
  filter: 'systems' | 'ai' | 'data' | 'languages';
  description: string;
  items: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  location: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  note?: string;
  highlights: string[];
}

export const PROFILE = {
  name: 'Parth Thakre',
  initials: 'PT',
  role: 'Software Developer',
  tagline: 'Backend · Distributed Systems · GenAI · Problem Solving',
  location: 'Nagpur, Maharashtra, India',
  availability: 'Open to SWE internships & roles',
  email: 'parththakre613@gmail.com',
  photo: './parth.jpg',
  resumeUrl: './resume.pdf',
  socials: {
    github: 'https://github.com/tparh',
    linkedin: 'https://linkedin.com/in/tparh',
    leetcode: 'https://leetcode.com/u/tparh/',
  },
  leetcode: {
    handle: 'tparh',
    solved: '750+',
    rating: '1680',
    language: 'C++',
    topics: ['DP', 'Graphs', 'Recursion', 'Greedy'],
  },
  heroBio:
    'I engineer fault-tolerant backends, event-driven microservices, and citation-grounded RAG pipelines — built for reliability beyond the happy path.',
  aboutParagraphs: [
    "I'm an Information Technology undergraduate at G. H. Raisoni College of Engineering, Nagpur, obsessed with everything behind the API response: service boundaries, concurrency safety, failure recovery, and observability.",
    "From Kafka-orchestrated microservices and atomic MongoDB transactions to page-aware RAG systems, I design software that explains itself and stays consistent under load. Outside system design, I stay sharp on DSA with 750+ LeetCode problems solved (1680 rating) in C++.",
  ],
};

export const FOCUS_AREAS: FocusArea[] = [
  {
    title: 'Distributed Systems & Backend',
    description: 'Microservices, gRPC, Kafka, Saga compensation, idempotency, and race-free state guards.',
    tag: 'CORE',
    icon: 'server',
  },
  {
    title: 'Generative AI & RAG',
    description: 'Semantic chunking, ChromaDB retrieval, LangChain fallbacks, and traceable citations.',
    tag: 'GENAI',
    icon: 'sparkles',
  },
  {
    title: 'Telemetry & Observability',
    description: 'OpenTelemetry, Jaeger tracing, redacted structured logs, health probes, and IoT workflows.',
    tag: 'OPS',
    icon: 'activity',
  },
  {
    title: 'Problem Solving & DSA',
    description: '750+ LeetCode solved (1680 rating) in C++ — DP, graphs, greedy, and clean complexity.',
    tag: 'DSA',
    icon: 'cpu',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Intern — Industrial Automation & IoT',
    organization: 'V. R. Jamdar Siemens Center of Excellence, VNIT Nagpur',
    subline: 'Industry 4.0 & Digitalization · Industrial Automation 4.0',
    location: 'Nagpur, India',
    period: 'Jan 2024 – Apr 2024',
    duration: '4 months',
    bullets: [
      'Engineered sensor-to-dashboard telemetry pipelines bridging industrial hardware and live monitoring UIs.',
      'Implemented IoT data acquisition and real-time device control workflows for industrial automation setups.',
      'Streamlined edge-to-dashboard communication protocols for dependable, low-latency telemetry transfer.',
    ],
    tags: ['Industrial IoT', 'Telemetry', 'Sensor-to-Dashboard', 'Hardware-Software Integration', 'Industry 4.0'],
    certificateUrl: './vnit-certificate.pdf',
    certificateId: '3D_VRJSCOE_1230',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'orderpulse',
    name: 'OrderPulse',
    tagline: 'Event-driven microservices platform built like production.',
    year: '2026',
    badge: 'Flagship · Microservices',
    featured: true,
    architectureType: '7 Microservices · Kafka · gRPC',
    summary: 'Isolated commerce services wired via Kafka KRaft, Consul-discovered gRPC, and full Jaeger tracing.',
    metrics: [
      { label: 'Services', value: '7 + UI' },
      { label: 'Databases', value: '4× PG + Redis' },
      { label: 'Tracing', value: 'W3C / Jaeger' },
    ],
    highlights: [
      '7 isolated services coordinated through Express 5 Gateway, Consul gRPC round-robin, and Kafka KRaft.',
      'Saga cancellation & compensation protected by an atomic monotonic terminal-state guard in Postgres.',
      'Idempotent HMAC-SHA256 Razorpay webhooks + atomic conditional stock decrements (CHECK qty >= 0).',
      'Redis 6-digit OTP auth, JWT auto-refresh on 401, Google OAuth2, RBAC, and gateway rate limiting.',
      'OpenTelemetry distributed tracing across every service with automatic Pino secret/OTP redaction.',
    ],
    specs: [
      { label: 'Service Topology', value: 'gateway · orders · payments · stock · kitchen · cart · notification', badge: '7 NODES' },
      { label: 'Service Discovery', value: 'HashiCorp Consul (5s TTL, 1s heartbeat, custom consul:/// gRPC resolver)', badge: 'ROUND-ROBIN' },
      { label: 'Event Backbone', value: 'Apache Kafka KRaft (order.*, user.*, dlq.main) + sync gRPC checks', badge: 'ASYNC + RPC' },
      { label: 'Verification', value: 'Vitest + Testcontainers (live Postgres & Redis) inside Docker Compose', badge: 'CI-READY' },
      { label: 'Security Posture', value: 'bcrypt cost-10, HS256 JWT rotation, raw-body webhook HMAC verification', badge: 'HARDENED' },
      { label: 'Observability', value: 'OTLP HTTP → Jaeger (:16686) + W3C traceparent + redacted JSON logs', badge: 'TRACED' },
    ],
    tech: [
      'Node.js 24',
      'TypeScript',
      'gRPC',
      'Apache Kafka',
      'PostgreSQL 15',
      'Redis',
      'Consul',
      'OpenTelemetry',
      'Jaeger',
      'Docker Compose',
      'React 19',
      'Vitest',
    ],
    githubUrl: 'https://github.com/tparh/OrderPulse',
    diagrams: [
      {
        label: 'System Architecture',
        src: './projects/orderpulse-architecture.png',
        caption: '7 backend microservices connected via Consul-discovered gRPC, Apache Kafka KRaft, 4× PostgreSQL databases, and Redis.',
      },
      {
        label: 'Order & Payment Lifecycle',
        src: './projects/orderpulse-lifecycle.png',
        caption: 'Event-driven order placement, webhook-verified payment, kitchen prep, and Saga cancellation/refund compensation flow.',
      },
    ],
  },
  {
    id: 'thali-trail',
    name: 'Thali Trail',
    tagline: 'Concurrency-safe food delivery in a strict modular monolith.',
    year: '2026',
    architectureType: '11 Domains · Modular Monolith',
    summary: 'Real-time ordering, atomic driver dispatch, and integer-paise billing across 11 decoupled modules.',
    metrics: [
      { label: 'Modules', value: '11 Domains' },
      { label: 'Test Suites', value: '12 Native' },
      { label: 'Dispatch', value: 'Atomic Claim' },
    ],
    highlights: [
      '11 autonomous domain modules with clean service interfaces, JWT RBAC, and ownership validation.',
      'Server-authoritative integer paise billing + immutable checkout snapshots eliminating float drift.',
      'Timing-safe HMAC-SHA256 webhooks (crypto.timingSafeEqual) backed by MongoDB ACID transactions.',
      'Atomic first-accept-wins driver dispatch + Socket.IO Redis adapter streaming 4s throttled GPS.',
      'Redis cache-aside menus, fixed-window rate limits, and BullMQ notification retries with DLQ.',
    ],
    specs: [
      { label: 'Spatial & ACID', value: 'MongoDB 2dsphere geo-queries + multi-document session transactions', badge: 'DATA' },
      { label: 'Queue Engine', value: 'BullMQ on Redis 7 — exponential backoff retries & replayable DLQ', badge: 'WORKERS' },
      { label: 'Realtime Layer', value: 'Socket.IO Redis adapter with room RBAC (order:id / user:id)', badge: 'WEBSOCKET' },
      { label: 'Ops & Tests', value: 'x-request-id tracing, /health & /ready probes, 12 node:test suites', badge: 'HARDENED' },
    ],
    tech: ['Node.js', 'Express.js', 'MongoDB', 'Redis', 'BullMQ', 'Socket.IO', 'JWT & RBAC', 'React 18', 'Vite'],
    githubUrl: 'https://github.com/tparh/Thali-Trial',
  },
  {
    id: 'ai-research-assistant',
    name: 'AI Research Assistant',
    tagline: 'Citation-backed RAG workspace with resilient LLM fallbacks.',
    year: '2026',
    architectureType: 'FastAPI · ChromaDB · RAG',
    summary: 'Semantic PDF search, page-aware citations, and multi-model Gemini Q&A that gracefully degrades.',
    metrics: [
      { label: 'Vector DB', value: 'ChromaDB' },
      { label: 'Citations', value: 'Page-Aware' },
      { label: 'Resilience', value: 'Local Fallback' },
    ],
    highlights: [
      'FastAPI ingestion pipeline extracting PDFs (PyPDF) into semantic chunks embedded in ChromaDB.',
      'Multi-model Gemini RAG orchestration via LangChain with automatic local fallback responses.',
      'Page-aware source metadata tracking filenames, page numbers, and chunk indices for traceability.',
      'Persistent multi-turn chat history (SQLAlchemy/SQLite), one-click summaries, and Swagger docs.',
    ],
    specs: [
      { label: 'Embedding Store', value: 'Sentence Transformers vectors indexed inside local ChromaDB', badge: 'RETRIEVAL' },
      { label: 'LLM Pipeline', value: 'LangChain + Google Gemini with graceful local fallback mode', badge: 'FAULT-SAFE' },
      { label: 'REST Endpoints', value: '/upload/pdf · /chat/ · /documents/ · /history/{id} · /summarize/{id}', badge: 'OPENAPI' },
      { label: 'Client Stack', value: 'React + TypeScript + Vite + Tailwind CSS + Axios', badge: 'UI' },
    ],
    tech: [
      'Python',
      'FastAPI',
      'LangChain',
      'Google Gemini',
      'ChromaDB',
      'Sentence Transformers',
      'SQLAlchemy',
      'SQLite',
      'React',
      'TypeScript',
    ],
    githubUrl: 'https://github.com/tparh/AI-Research-Assistant',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'distributed',
    index: '01',
    category: 'Distributed Systems & Architecture',
    filter: 'systems',
    description: 'Service boundaries, fault tolerance, and concurrency control.',
    items: [
      'Microservices',
      'Modular Monolith',
      'Event-Driven Architecture',
      'Saga Pattern',
      'gRPC',
      'Apache Kafka (KRaft)',
      'Idempotency',
      'Concurrency Control',
      'Rate Limiting',
      'Consul Service Discovery',
      'System Design',
    ],
  },
  {
    id: 'backend',
    index: '02',
    category: 'Backend & Real-Time APIs',
    filter: 'systems',
    description: 'Low-latency APIs, auth flows, webhooks, and live sockets.',
    items: [
      'Node.js',
      'Express.js',
      'FastAPI',
      'REST APIs',
      'WebSockets',
      'Socket.IO',
      'BullMQ',
      'JWT & OAuth2',
      'RBAC',
      'HMAC Webhooks',
    ],
  },
  {
    id: 'ai',
    index: '03',
    category: 'Generative AI & RAG',
    filter: 'ai',
    description: 'Retrieval pipelines, embeddings, citations, and LLM resilience.',
    items: [
      'RAG Pipelines',
      'LangChain',
      'Google Gemini API',
      'Sentence Transformers',
      'Semantic Search',
      'Source Citations',
      'LLM Fallbacks',
      'AI Agents (Exploring)',
    ],
  },
  {
    id: 'observability',
    index: '04',
    category: 'Observability, Telemetry & IoT',
    filter: 'systems',
    description: 'Tracing, safe structured logs, probes, and sensor pipelines.',
    items: [
      'OpenTelemetry',
      'Jaeger Tracing',
      'Pino Structured Logging',
      'Secret Redaction',
      'Correlation IDs',
      'Health & Ready Probes',
      'Industrial IoT',
      'Sensor-to-Dashboard Telemetry',
    ],
  },
  {
    id: 'data',
    index: '05',
    category: 'Databases, Caching & Vectors',
    filter: 'data',
    description: 'Relational integrity, geo-indexing, caching, and vector stores.',
    items: ['PostgreSQL', 'Redis', 'MongoDB', 'ChromaDB', 'SQLite', 'Drizzle ORM', 'SQLAlchemy'],
  },
  {
    id: 'infra',
    index: '06',
    category: 'Infrastructure, Testing & Tooling',
    filter: 'data',
    description: 'Containerized stacks, automated integration tests, and Linux.',
    items: [
      'Docker',
      'Docker Compose',
      'Nginx',
      'Linux',
      'Git & GitHub',
      'Vitest',
      'Testcontainers',
      'Node Test Runner',
      'Postman',
    ],
  },
  {
    id: 'languages',
    index: '07',
    category: 'Languages',
    filter: 'languages',
    description: 'Strong algorithmic C++ paired with TypeScript and Python.',
    items: ['C++', 'TypeScript', 'JavaScript', 'Python', 'Java', 'SQL'],
  },
  {
    id: 'frontend',
    index: '08',
    category: 'Frontend Engineering',
    filter: 'languages',
    description: 'Fast, responsive interfaces built to complement backend systems.',
    items: ['React 19', 'Redux', 'Vite', 'Tailwind CSS', 'TanStack Query', 'Zustand', 'React Router'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    school: 'G. H. Raisoni College of Engineering',
    degree: 'B.Tech in Information Technology',
    location: 'Nagpur, India',
    period: '2024 – 2027 (Present)',
    scoreLabel: 'CGPA',
    scoreValue: '8.56 / 10',
    highlights: [
      'Focused on Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, and System Design.',
      'Building production-style distributed systems, microservices, and RAG applications alongside coursework.',
    ],
  },
  {
    school: 'Government Polytechnic Nagpur',
    degree: 'Diploma in Electronics & Telecommunication',
    location: 'Nagpur, India',
    period: '2021 – 2024',
    scoreLabel: 'Percentage',
    scoreValue: '85.85%',
    note: 'Distinction',
    highlights: [
      'Strong hardware-software foundation covering digital electronics, microcontrollers, and industrial communication.',
      'Completed a 4-month Industrial Automation 4.0 & IoT internship at VNIT Siemens Center of Excellence.',
    ],
  },
];

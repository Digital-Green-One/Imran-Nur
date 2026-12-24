export type CaseStudyCategory = 'all' | 'ahz-suite' | 'ai' | 'fintech-erp';

export interface CaseStudy {
  id: string;
  slug: string;
  index: string;
  title: string;
  organization: string;
  period: string;
  category: Exclude<CaseStudyCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  challenge: string;
  solution: string[];
  outcomes: { metric: string; label: string }[];
  roles?: string[];
  modules?: string[];
  tech: string[];
  liveUrl?: string;
  liveLabel?: string;
  featured?: boolean;
}

export interface EcosystemNode {
  id: string;
  shortLabel: string;
  shortMeta?: string;
  title: string;
  layer: string;
  description: string;
  flow: string[];
  highlights: string[];
  url?: string;
  urlLabel?: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  context?: string;
  externalUrl?: string;
  externalLabel?: string;
  bullets: string[];
  keySystems: string[];
}

export interface SkillGroup {
  domain: string;
  items: string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export const PROFILE = {
  name: 'Imran Nur',
  role: 'Software, AI & Forward Deployed Engineer',
  location: 'Khilkhet, Dhaka, Bangladesh',
  email: 'imrannurint@gmail.com',
  phone: '+880 1608217984',
  phoneHref: '+8801608217984',
  linkedin: 'https://www.linkedin.com/in/imrannur/',
  github: 'https://github.com/imrannurint',
  resumePdf: '/storage/Imran_Nur_Resume.pdf',
  portrait: '/storage/imran-nur-portrait.png',
  portfolioUrl: 'https://imranur.me',
  summary:
    'Software, AI & Forward Deployed Engineer with 4.5+ years of experience building production backend systems, multi-tenant CRMs, ERP modules, and financial workflows across enterprise SaaS, AI, and fintech. Works directly with stakeholders and leadership across countries to turn business problems into end-to-end production solutions.',
  ahzUrl: 'https://www.ahzassociates.com/',
};

export const PROOF_METRICS = [
  { value: '3×', label: 'CRM API throughput in load tests (22 to 70 req/s)' },
  { value: '10M+', label: 'Records in a single Elasticsearch index' },
  { value: '68% / 80%+', label: 'Faster search / faster reports in the same load tests' },
  { value: '4.5+ Years', label: 'Production backend, SaaS, fintech & AI engineering' },
];

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: 'cms',
    shortLabel: 'Dynamic CMS',
    shortMeta: 'ahzassociates.com · SEO & leads',
    title: 'AHZ Associates Dynamic CMS',
    layer: 'Acquisition & Lead Generation',
    description:
      'Custom dynamic CMS (backend API and React/Next.js admin panel) powering ahzassociates.com—built so SEO and content teams can publish localized pages fast with built-in SEO auto-checks and direct CRM lead capture.',
    flow: ['Admin Editor', 'SEO Auto-Check', 'Live Page', 'CRM Lead'],
    highlights: [
      'Full-stack page builder & frontend admin panel with automated SEO validation',
      'Localized country content pipelines without developer bottlenecks',
      'Real-time lead ingestion synced straight into the core CRM',
    ],
    url: 'https://www.ahzassociates.com/',
    urlLabel: 'Visit ahzassociates.com',
  },
  {
    id: 'crm',
    shortLabel: 'CRM & Finance',
    title: 'Multi-Tenant CRM & Finance Platform',
    layer: 'Core In-House System · HubSpot Replacement',
    description:
      'Microservices-based HubSpot replacement running on AWS EKS (Helm & auto-scaling)—serving millions of leads and 1,000+ active users across directors, sales and counseling teams, and international students.',
    flow: ['Request', 'Per-API RBAC', 'Microservice', 'EKS Auto-Scale'],
    highlights: [
      '3× API throughput in load tests (22 to 70 req/s), 68% faster search, 80%+ faster reports',
      'Elasticsearch over PostgreSQL search (10M+ records in one index) + read/write DB replication',
      'Per-API RBAC with real-time sync (RabbitMQ Pub/Sub) and scheduled reconciliation as backup',
      'Metabase-style performance reporting and Marketing hub (Meta/Google Ads, lead forms, routing)',
    ],
  },
  {
    id: 'ai',
    shortLabel: 'AI Document Extraction',
    shortMeta: 'Passports, files & RAG',
    title: 'AI Document Extraction & RAG Systems',
    layer: 'AI Pipeline · Extraction & Internal RAG',
    description:
      'Built AI document extraction for passports and other files alongside RAG-based internal knowledge systems—turning uploaded documents into validated PostgreSQL records without blocking peak intake.',
    flow: ['File Upload', 'Async Queue', 'OCR + LLM Parse', 'PostgreSQL Sync'],
    highlights: [
      'Extracts structured fields from passports and other files directly into PostgreSQL',
      'Runs asynchronously over background queues with validation review—zero blocking during peak intake',
      'RAG-based internal knowledge systems grounded in consultancy documentation',
    ],
  },
  {
    id: 'compliance',
    shortLabel: 'Compliance App',
    title: 'Compliance Management Application',
    layer: 'Risk & Verification Workflow',
    description:
      'In-house compliance suite connected directly to CRM applications to audit student files, verify documents, and enforce stage-gated approvals.',
    flow: ['Submission', 'Rule Checks', 'Audit Trail', 'Approval'],
    highlights: [
      'Checklist-driven verification synced directly with student submissions',
      'Role-specific sign-off trails and escalation queues',
      'Distributed tracing and centralized audit visibility across regional teams',
    ],
  },
  {
    id: 'portal',
    shortLabel: 'Student Portal',
    title: 'International Student Portal',
    layer: 'Self-Service Application Hub',
    description:
      'Country-aware portal connecting students directly to counselors, application milestones, document uploads, and live offer status updates.',
    flow: ['Student Login', 'Doc Upload', 'AI Extraction', 'Live Status'],
    highlights: [
      'Unified authentication and real-time tracking synced with the core CRM',
      'Direct document upload connected to AI extraction pipelines',
      'Serves international applicants across multiple AHZ country offices',
    ],
  },
  {
    id: 'partner',
    shortLabel: 'Partner Portal',
    title: 'Connected Partner Management',
    layer: 'External Partners & Settlements',
    description:
      'In-house partner workspace connecting sub-agents and university partners to submitted student pipelines, application progress, and financial settlements.',
    flow: ['Partner Lead', 'Attribution', 'Application', 'Settlement'],
    highlights: [
      'Scoped multi-tenant access for external recruitment partners',
      'Automated lead attribution and real-time application visibility',
      'Integrated directly with core Finance and settlement modules',
    ],
  },
  {
    id: 'interview-prep',
    shortLabel: 'Interview Prep',
    shortMeta: 'In development',
    title: 'Student Interview-Prep Platform (In development)',
    layer: 'In development · CRM-Connected',
    description:
      'Currently building an in-house student interview-preparation platform connected directly to the CRM so counselors and students track readiness inside one unified workflow.',
    flow: ['CRM Profile', 'Mock Session', 'Feedback', 'Readiness Sync'],
    highlights: [
      'Directly connected to student records and application stages in the core CRM',
      'Designed to help international applicants prepare for university & visa interviews',
      'Built on shared in-house authentication, API contracts, and observability standards',
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'ahz-cms',
    slug: 'ahz-cms',
    index: '01',
    title: 'AHZ Associates Dynamic CMS & Lead Engine',
    organization: 'MH Global Group · AHZ Associates',
    period: '2026 – Present',
    category: 'ahz-suite',
    categoryLabel: 'AHZ In-House Suite',
    featured: true,
    summary:
      'Engineered the dynamic CMS backend and frontend admin panel powering ahzassociates.com—giving SEO and content teams easy publishing with built-in SEO auto-checks and tracing while turning multi-country student traffic into routed CRM leads.',
    challenge:
      'Global education consultancy SEO and content teams across multiple countries needed an intuitive admin interface to create and publish localized courses, university guides, and regional campaigns quickly with consistent SEO quality and direct lead routing.',
    solution: [
      'Built both the dynamic CMS backend API and the React/Next.js frontend admin panel so SEO teams and content creators can manage structured pages, landing funnels, and localized content without waiting on developers.',
      'Integrated built-in SEO auto-checks directly inside the admin editor to validate page structure, metadata, and search readiness before publishing, with tracing for production reliability.',
      'Connected public inquiry forms and campaign funnels directly into the in-house CRM lead ingestion pipeline via event-driven asynchronous workflows.',
      'Optimized PostgreSQL queries and Redis caching layers to keep high-traffic regional landing pages fast during peak international intake seasons.',
    ],
    outcomes: [
      { metric: 'Live', label: 'Production platform at ahzassociates.com' },
      { metric: 'SEO Checks', label: 'Built directly into the admin editor' },
      { metric: 'Full-Stack', label: 'Backend API + frontend admin panel' },
    ],
    modules: [
      'Frontend Admin Panel & Page Builder',
      'Built-in SEO Auto-Checker & Tracing',
      'Localized Multi-Country Routing',
      'Lead Capture & Attribution APIs',
    ],
    tech: ['Python', 'FastAPI', 'Django REST', 'PostgreSQL', 'Redis', 'Next.js', 'AWS'],
    liveUrl: 'https://www.ahzassociates.com/',
    liveLabel: 'Visit ahzassociates.com',
  },
  {
    id: 'multi-tenant-crm',
    slug: 'crm-platform',
    index: '02',
    title: 'Multi-Tenant CRM, Search & Finance Platform',
    organization: 'MH Global Group · AHZ Associates',
    period: '2026 – Present',
    category: 'ahz-suite',
    categoryLabel: 'AHZ In-House Suite',
    featured: true,
    summary:
      'Microservices-based in-house HubSpot replacement on AWS EKS (Helm & auto-scaling)—delivering 3× API throughput, 10M+ Elasticsearch indexing, per-API RBAC, Metabase-style reporting, and a Meta/Google Ads marketing hub for 1,000+ global users.',
    challenge:
      'Off-the-shelf HubSpot CRM could not flexibly model multi-country education workflows, paid ad lead capture from Meta and Google, high-volume search and reporting speed, or elastic traffic scaling across peak global intake seasons.',
    solution: [
      'Architected a microservices-based multi-tenant CRM & Finance platform replacing HubSpot, deployed on AWS EKS with Helm charts and auto-scaling across core AWS services (EC2, ECS, EKS, S3, RDS, IAM, VPC, CloudWatch).',
      'Increased CRM API throughput 3× in load tests (22 to 70 req/s) with Redis caching, indexing, and non-blocking calls; made search 68% faster and reports over 80% faster; helped maintain uptime.',
      'Chose Elasticsearch over PostgreSQL search for speed and to combine multiple tables in one NoSQL store (10M+ records in a single index); set up read/write database replication.',
      'Built per-API RBAC with real-time sync (RabbitMQ Pub/Sub) and scheduled reconciliation as backup.',
      'Delivered a Metabase-style reporting service (counselor and manager performance), configurable CRM/finance workflows, and a Marketing module integrating Meta & Google Ads, Facebook lead form creation, and automated routing.',
    ],
    outcomes: [
      { metric: '3× (22→70)', label: 'Req/s API throughput in load tests' },
      { metric: '10M+', label: 'Records in one Elasticsearch index' },
      { metric: '68% / 80%+', label: 'Faster search / reports in load tests' },
    ],
    roles: ['Counselor', 'Director', 'Sales teams', 'International Students', 'External Partners'],
    modules: [
      'Elasticsearch 10M+ Search Layer',
      'Per-API RBAC (RabbitMQ + Reconciliation)',
      'Metabase-Style Reporting Service',
      'Marketing Hub (Meta/Google Ads, Lead Forms)',
    ],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Elasticsearch', 'Redis', 'RabbitMQ', 'AWS EKS + Helm', 'Meta/Google Ads'],
  },
  {
    id: 'ai-passport-intelligence',
    slug: 'ai-document-extraction',
    index: '03',
    title: 'AI Document Extraction & RAG Knowledge Systems',
    organization: 'MH Global Group · AHZ Associates',
    period: '2026 – Present',
    category: 'ai',
    categoryLabel: 'AI & Automation',
    summary:
      'Automated document extraction pipeline (passports and other files) directly into PostgreSQL paired with RAG-based internal knowledge systems reducing manual data entry across global admissions teams.',
    challenge:
      'Counselors and compliance officers spent significant time manually transcribing passport details and academic documents into the CRM, introducing delays and entry errors.',
    solution: [
      'Built an asynchronous AI document pipeline accepting passports and other files, running OCR and LLM-guided structured extraction, and persisting validated fields directly into PostgreSQL.',
      'Integrated confidence checks and review workflows so staff could confirm extracted identity fields cleanly before advancing applications.',
      'Developed RAG-based internal knowledge retrieval services giving global teams instant contextual answers grounded in consultancy documentation.',
    ],
    outcomes: [
      { metric: 'Automated', label: 'Passports & files to DB fields' },
      { metric: 'Async', label: 'Non-blocking queue-backed AI pipelines' },
      { metric: 'RAG', label: 'Internal knowledge & document search' },
    ],
    modules: [
      'Passport & File Upload Preprocessing',
      'Structured Text-to-DB Extraction',
      'RAG Knowledge Retrieval',
      'Async Worker Pipelines',
    ],
    tech: ['Python', 'OpenAI', 'Claude', 'Gemini', 'LangChain', 'LangGraph', 'pgvector', 'Celery'],
  },
  {
    id: 'connected-inhouse-suite',
    slug: 'in-house-suite',
    index: '04',
    title: 'Compliance App, Portals & Interview Prep',
    organization: 'MH Global Group · In-House Ecosystem',
    period: '2026 – Present',
    category: 'ahz-suite',
    categoryLabel: 'AHZ In-House Suite',
    summary:
      'Interconnected suite of in-house web applications extending the CRM core across compliance verification, student self-service, partner collaboration, and a new CRM-connected student interview-preparation platform (in development).',
    challenge:
      'Student acquisition, compliance auditing, partner coordination, and interview preparation are tightly coupled operationally—requiring shared identity, consistent APIs, and single-source-of-truth records.',
    solution: [
      'Designed shared backend services and event-driven hooks connecting the Compliance Management App, Student Portal, and Connected Partner Portal directly to the CRM.',
      'Currently building a CRM-connected student interview-preparation platform (in development) on shared RBAC, API contracts, and observability standards.',
      'Applied OpenTelemetry/SigNoz tracing, centralized structured logging, and Redis caching across services to improve reliability and incident response.',
    ],
    outcomes: [
      { metric: '3 Apps + 1 in development', label: 'Compliance, Student, Partner & Prep' },
      { metric: 'In-House', label: 'End-to-end owned architecture' },
      { metric: 'Traced', label: 'OpenTelemetry & SigNoz observability' },
    ],
    modules: [
      'Compliance Management App',
      'Student Self-Service Portal',
      'Connected Partner Management',
      'Student Interview-Prep Platform (In development)',
    ],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'OpenTelemetry', 'SigNoz', 'React', 'Next.js'],
  },
  {
    id: 'techknowgram-ai-saas',
    slug: 'ai-builder-crm-erp',
    index: '05',
    title: 'AI Assistant, Bolt.new-Style Builder & Custom CRM/ERP',
    organization: 'TechKnowGram Ltd',
    period: '2024 – 2026',
    category: 'ai',
    categoryLabel: 'AI & Automation',
    summary:
      'Enterprise AI assistant with RAG, Bolt.new-style AI app-builder SaaS backend on AWS ECS with Stripe billing and database partitioning, CRM/Fashion ERP/warehouse systems with resilient email indexing, Terraform/Ansible AWS setup (VPC, EKS, RDS, IAM), and Lambda/EventBridge/SES automation with disaster-recovery backups.',
    challenge:
      'Teams needed natural-language access to company data, a multi-LLM SaaS backend on AWS ECS with usage quotas and partitioned data, resilient email indexing under API limits, automated cloud infrastructure, and reliable disaster recovery.',
    solution: [
      'Built an enterprise AI assistant for natural-language access to company data with document analysis, semantic search, conversation memory, and RAG.',
      'Built the backend for an AI app-builder SaaS (Bolt.new-style) on AWS ECS using multiple LLMs and agents; added Stripe billing, usage quotas, secure webhooks, and database partitioning.',
      'Built CRM, Fashion ERP, and warehouse systems, and an email-indexing service that handles API limits with retries, duplicate checks, and failover; mentored 3 developers (2 frontend, 1 backend).',
      'Automated VPS setup with Ansible and moved services to AWS EC2 and ECS with Terraform; configured VPC, EKS, RDS, and IAM; improved speed with database indexing and caching.',
      'Automated server restarts and email alerts with AWS Lambda, EventBridge, and SES; set up automatic database backups to a company-owned server for disaster recovery.',
    ],
    outcomes: [
      { metric: 'AI SaaS', label: 'Multi-LLM on AWS ECS, Stripe & quotas' },
      { metric: 'Ansible + TF', label: 'VPC, EKS, RDS, IAM & ECS/EC2 setup' },
      { metric: 'Lambda + DR', label: 'Alerts, restarts & DB backup server' },
    ],
    modules: [
      'Enterprise AI Assistant & RAG',
      'AI App-Builder SaaS (AWS ECS)',
      'CRM, Fashion ERP & Email Indexing',
      'Lambda/EventBridge/SES & DR Backups',
    ],
    tech: ['Python', 'Django', 'OpenAI', 'Claude', 'LangChain', 'Stripe', 'Ansible', 'Terraform', 'AWS ECS/EC2', 'Lambda', 'EventBridge', 'SES'],
  },
  {
    id: 'bnpl-fintech',
    slug: 'bnpl-school-management',
    index: '06',
    title: 'BNPL Fintech & School Management System',
    organization: 'ExCode',
    period: '2022 – 2024',
    category: 'fintech-erp',
    categoryLabel: 'Fintech & ERP',
    summary:
      'Production-grade backend systems for education and fintech, including a School Management System, Buy Now Pay Later (BNPL), loans, partner settlements, transaction processing, and audit trails.',
    challenge:
      'Financial transactions, loan schedules, multi-party settlements, and academic administration required strict transactional integrity, auditable ledgers, and fine-grained multi-role access control.',
    solution: [
      'Built backend systems for education and fintech spanning a School Management System, Buy Now Pay Later (BNPL), loans, partner settlements, and financial transaction processing.',
      'Implemented full audit trails and integrated payment gateways, cloud documents, and notification services to automate core workflows.',
      'Secured platforms with RBAC, JWT, phone/email verification, and workflow-based access control.',
    ],
    outcomes: [
      { metric: 'BNPL', label: 'Loans, installments & settlements' },
      { metric: 'School ERP', label: 'Academic, student & fee workflows' },
      { metric: 'RBAC', label: 'JWT & verified multi-role security' },
    ],
    modules: [
      'School Management System',
      'BNPL & Loan Lifecycle Engine',
      'Partner Settlements & Audit Trails',
      'Payment & Notification Integrations',
    ],
    tech: ['Python', 'Django REST', 'PostgreSQL', 'MySQL', 'Docker', 'AWS'],
  },
  {
    id: 'multi-tenant-org-platform',
    slug: 'multi-tenant-org-platform',
    index: '07',
    title: 'Multi-Tenant Organization Management Platform',
    organization: 'Personal Project',
    period: 'Personal project',
    category: 'ai',
    categoryLabel: 'AI & Automation',
    featured: true,
    summary:
      'Multi-tenant platform for 3 main organization types (education, hospital, and hotel) with isolated data, double-entry finance ledger, a human-in-the-loop LangGraph agent, hybrid RAG, and a read-only MCP server.',
    challenge:
      'Building a single safe SaaS architecture that serves fundamentally different organization domains while letting AI agents act on live tenant data while checking answers against source documents and blocking unapproved changes.',
    solution: [
      'Built a multi-tenant platform for 3 main organization types (education, hospital, and hotel) with strict data isolation, role-based permissions, audit logs, and a double-entry finance ledger.',
      'Built a LangGraph AI agent (Claude, Gemini) featuring permission-based tool calling, mandatory human approval before changing data, and conversation memory persisted in PostgreSQL.',
      'Added agentic RAG with hybrid search (BM25 and embeddings), source-document answer checking, and a read-only MCP server protected by revocable keys.',
    ],
    outcomes: [
      { metric: '3 Org Types', label: 'Education, hospital & hotel SaaS + ledger' },
      { metric: 'LangGraph', label: 'Human-approved agent tool calling' },
      { metric: 'MCP + RAG', label: 'Hybrid BM25 search & revocable keys' },
    ],
    modules: [
      'Double-Entry Finance Ledger',
      'Human-in-the-Loop LangGraph Agent',
      'Agentic Hybrid RAG (BM25 + Embeddings)',
      'Read-Only MCP Server (Revocable Keys)',
    ],
    tech: ['Django', 'DRF', 'LangGraph', 'LangChain', 'RAG', 'MCP', 'PostgreSQL', 'Next.js', 'TypeScript'],
  },
];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'mh-global',
    company: 'MH Global Group',
    role: 'Software, AI & Forward Deployed Engineer (Python, Django)',
    location: 'Dhaka, Bangladesh',
    period: '2026 – Present',
    context: 'In-house product suite including AHZ Associates',
    externalUrl: 'https://www.ahzassociates.com/',
    externalLabel: 'ahzassociates.com',
    bullets: [
      'Work directly with directors, sales, and counseling teams across countries to turn business problems into production systems; lead system design, PR reviews, and mentoring.',
      'Architected a multi-tenant microservices CRM & Finance platform that replaced HubSpot, serving millions of leads and 1,000+ active users on AWS EKS with Helm and auto-scaling.',
      'Increased CRM API throughput 3× in load tests (22 to 70 requests/s) with Redis caching, indexing, and non-blocking calls; made search 68% faster and reports over 80% faster; helped maintain uptime.',
      'Chose Elasticsearch over PostgreSQL search for speed and to combine multiple tables in one NoSQL store (10M+ records in a single index); set up read/write database replication.',
      'Built per-API RBAC with real-time sync (RabbitMQ Pub/Sub) and scheduled reconciliation as backup.',
      'Built a Metabase-style reporting service (including counselor and manager performance), configurable CRM and finance workflows, and a Marketing module (Meta/Google Ads, lead forms, routing).',
      'Built AI document extraction (passports, etc.), RAG systems, AHZ Associates CMS (ahzassociates.com) backend and frontend admin panel, Student Portal, Partner Management, and Compliance App; now building a CRM-linked student interview-preparation platform (in development).',
    ],
    keySystems: [
      'Multi-Tenant CRM & Finance',
      'Elasticsearch 10M+ Layer',
      'Per-API RBAC (RabbitMQ + Backup Sync)',
      'Metabase-Style Reporting',
      'Meta & Google Ads Hub',
      'AHZ CMS & Admin Panel',
      'AI Document Extraction',
      'Interview-Prep Platform (In development)',
    ],
  },
  {
    id: 'techknowgram',
    company: 'TechKnowGram Ltd',
    role: 'Software & AI Engineer (Python, Django)',
    location: 'Dhaka, Bangladesh',
    period: '2024 – 2026',
    bullets: [
      'Built an enterprise AI assistant for natural-language access to company data, with document analysis, semantic search, conversation memory, and RAG.',
      'Built the backend for an AI app-builder SaaS (Bolt.new-style) on AWS ECS using multiple LLMs and agents; added Stripe billing, usage quotas, secure webhooks, and database partitioning.',
      'Built CRM, Fashion ERP, and warehouse systems, and an email-indexing service that handles API limits with retries, duplicate checks, and failover; mentored 3 developers (2 frontend, 1 backend).',
      'Automated VPS setup with Ansible and moved services to AWS EC2 and ECS with Terraform; configured VPC, EKS, RDS, and IAM; improved speed with database indexing and caching.',
      'Automated server restarts and email alerts with AWS Lambda, EventBridge, and SES; set up automatic database backups to a company-owned server for disaster recovery.',
    ],
    keySystems: [
      'Enterprise AI Assistant',
      'AI App-Builder SaaS (AWS ECS)',
      'CRM, Fashion ERP & Email Indexing',
      'Ansible & Terraform AWS',
      'DR Backups & AWS Lambda',
    ],
  },
  {
    id: 'excode',
    company: 'ExCode',
    role: 'Software Engineer',
    location: 'Remote',
    period: '2022 – 2024',
    bullets: [
      'Built backend systems for education and fintech, including a School Management System, Buy Now Pay Later (BNPL), loans, partner settlements, transaction processing, and audit trails.',
      'Integrated payment gateways, cloud documents, and notification services; implemented RBAC, JWT, phone/email verification, and workflow-based access control.',
    ],
    keySystems: ['School Management System', 'BNPL & Loans Platform', 'Partner Settlements', 'Payment Integrations'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    domain: 'Languages & AI Tools',
    items: ['Python', 'TypeScript', 'Golang', 'Claude Code', 'Antigravity', 'Cursor', 'Copilot'],
  },
  {
    domain: 'Backend & APIs',
    items: ['FastAPI', 'Django REST Framework (DRF)', 'Node.js', 'REST APIs', 'GraphQL', 'WebSockets', 'gRPC', 'JWT', 'OAuth 2.0'],
  },
  {
    domain: 'Architecture & Messaging',
    items: ['Microservices', 'Event-Driven Architecture', 'Distributed Systems', 'System Design (HLD/LLD)', 'Database Replication & Partitioning', 'RabbitMQ', 'Kafka', 'Celery'],
  },
  {
    domain: 'Databases & Search',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Elasticsearch', 'Supabase', 'pgvector'],
  },
  {
    domain: 'AI & LLM',
    items: ['Multi-Provider LLMs (OpenAI, Claude, Gemini, OpenRouter)', 'LangChain', 'LangGraph', 'RAG', 'AI Agents', 'MCP', 'Semantic Search', 'Vector Search', 'Prompt Engineering'],
  },
  {
    domain: 'Cloud & DevOps',
    items: ['AWS (EC2, ECS, EKS, Lambda, S3, RDS, IAM, VPC, EventBridge, SES, CloudWatch)', 'Docker', 'Kubernetes', 'Helm', 'Terraform', 'Ansible', 'Git', 'GitHub Actions (CI/CD)', 'NGINX', 'Linux', 'OpenTelemetry', 'SigNoz'],
  },
  {
    domain: 'Frontend & Integrations',
    items: ['React', 'Next.js', 'Stripe', 'Meta Ads', 'Google Ads', 'WhatsApp API', 'Gmail API', 'Google Calendar API'],
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    degree: 'Master of Science in Cyber Security',
    institution: 'World University of Bangladesh',
    location: 'Dhaka, Bangladesh',
    period: '2024 – 2025',
  },
  {
    degree: 'Bachelor of Science in Computer Science',
    institution: 'World University of Bangladesh',
    location: 'Dhaka, Bangladesh',
    period: 'Sep. 2018 – Sep. 2022',
  },
];

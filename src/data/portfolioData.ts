export type CaseStudyCategory = 'all' | 'ahz-suite' | 'ai' | 'fintech-erp';

export interface CaseStudy {
  id: string;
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
  title: string;
  layer: string;
  description: string;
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
  name: 'Imran Nur Tanha',
  role: 'Backend, AI & Forward Deployed Engineer',
  location: 'Khilkhet, Dhaka, Bangladesh',
  email: 'imrannurint@gmail.com',
  phone: '01608217984',
  phoneHref: '+8801608217984',
  linkedin: 'https://www.linkedin.com/in/imrannur/',
  github: 'https://github.com/imrannurint',
  resumePdf: '/assets/aistudio/Imran_Nur_27af7476.pdf',
  portrait: '/assets/aistudio/own.jpg_2245e8a4.png',
  summary:
    'Backend-focused full-stack software, AI, and forward deployed engineer with 4+ years of experience meeting directly with stakeholders, turning messy business problems into technical architecture, and shipping enterprise-grade multi-tenant CRMs, dynamic CMS platforms, fintech systems, ERP software, and production LLM workflows.',
  ahzUrl: 'https://www.ahzassociates.com/',
};

export const PROOF_METRICS = [
  { value: 'Millions', label: 'Leads processed inside the in-house CRM' },
  { value: '1,000+', label: 'Active global users across 5+ staff & student roles' },
  { value: '6+', label: 'Connected in-house education & finance products' },
  { value: '4+ Years', label: 'Production backend, SaaS, fintech & AI delivery' },
];

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: 'cms',
    shortLabel: 'Dynamic CMS',
    title: 'AHZ Associates Dynamic CMS',
    layer: 'Acquisition & Lead Generation',
    description:
      'Public-facing multi-region education consultancy website powered by a custom dynamic CMS (backend and frontend admin panel) built for SEO and content teams—featuring streamlined content creation, a built-in SEO-friendly auto-checker, and high-volume student lead capture.',
    highlights: [
      'Full-stack dynamic page builder & frontend admin panel with a built-in SEO-friendly auto-checker',
      'Localized country content pipelines & fast publishing without engineering bottlenecks',
      'Direct real-time lead ingestion into the central in-house CRM',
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
      'Replaced HubSpot CRM with a custom microservices-based multi-tenant platform on AWS EKS with auto-scaling, handling millions of leads and 1,000+ daily users across counselors, directors, CREs, BDEs, and international students.',
    highlights: [
      'Microservices architecture with per-API RBAC authorization powered by Redis caching & RabbitMQ Pub/Sub sync',
      'Hands-on Amazon EKS auto-scaling & AWS infrastructure (RDS, S3, IAM, VPC, CloudWatch) for peak intake traffic',
      'Built-in Marketing module integrating Meta (Facebook) & Google Ads, FB lead form creation, and ad-lead capture',
      'Dynamic report builder for custom cross-role and executive analytics',
    ],
  },
  {
    id: 'ai',
    shortLabel: 'AI Extraction',
    title: 'Passport Upload & Document Intelligence',
    layer: 'AI Pipeline · OCR + Structured DB Sync',
    description:
      'Automated document intake allowing staff and students to upload passports and academic records, extracting structured text directly into validated database fields.',
    highlights: [
      'Passport upload to structured JSON extraction directly persisted in PostgreSQL',
      'Asynchronous processing queues preventing blocking during peak intake',
      'RAG-based knowledge workflows supporting counselor query resolution',
    ],
  },
  {
    id: 'compliance',
    shortLabel: 'Compliance App',
    title: 'Compliance Management Application',
    layer: 'Risk & Verification Workflow',
    description:
      'Dedicated in-house compliance suite connected directly to CRM applications to audit student files, verify documents, and enforce stage-gated approvals.',
    highlights: [
      'Checklist-driven verification flows synced with student submissions',
      'Role-specific sign-off trails and escalation queues',
      'Reduced manual back-and-forth across regional admissions teams',
    ],
  },
  {
    id: 'portal',
    shortLabel: 'Student Portal',
    title: 'International Student Portal',
    layer: 'Self-Service Application Hub',
    description:
      'Country-aware portal connecting students directly to their counselors, application milestones, uploaded documents, and real-time offer updates.',
    highlights: [
      'Unified login and live status tracking synced with the core CRM',
      'Secure document upload hooked into AI extraction pipelines',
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
    highlights: [
      'Scoped multi-tenant access for external recruitment partners',
      'Automated lead attribution and application visibility',
      'Linked directly with the core Finance and settlement modules',
    ],
  },
  {
    id: 'lms',
    shortLabel: 'MIE English LMS',
    title: 'MIE English LMS',
    layer: 'In-House Learning Platform',
    description:
      'Part of the broader in-house product ecosystem supporting English language instruction, learner progress tracking, and structured course delivery.',
    highlights: [
      'Built in-house alongside the CRM, CMS, and student applications',
      'Shared authentication and backend engineering standards',
      'Scalable REST APIs designed for reliable concurrent learner usage',
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'ahz-cms',
    index: '01',
    title: 'AHZ Associates Dynamic CMS & Lead Engine',
    organization: 'MH Global Group · AHZ Associates',
    period: '2026 – Present',
    category: 'ahz-suite',
    categoryLabel: 'AHZ In-House Suite',
    featured: true,
    summary:
      'Engineered the dynamic CMS backend and frontend admin panel powering ahzassociates.com—giving SEO and content teams easy publishing with a built-in SEO-friendly auto-checker while turning multi-country student traffic into routed CRM leads.',
    challenge:
      'Global education consultancy SEO and content teams across multiple countries needed an intuitive admin interface to create and publish localized courses, university guides, and regional campaigns quickly with consistent SEO quality and direct lead routing.',
    solution: [
      'Built both the dynamic CMS backend API and the React/Next.js frontend admin panel so SEO teams and content creators can manage structured pages, landing funnels, and localized content without waiting on developers.',
      'Integrated a built-in SEO-friendly auto-checker directly inside the admin editor to validate page structure, metadata, and search readiness before publishing.',
      'Connected public inquiry forms and campaign funnels directly into the in-house CRM lead ingestion pipeline via event-driven asynchronous workflows.',
      'Optimized PostgreSQL queries and Redis caching layers to keep high-traffic regional landing pages fast during peak international intake seasons.',
    ],
    outcomes: [
      { metric: 'Live', label: 'Production platform at ahzassociates.com' },
      { metric: 'SEO Checker', label: 'Built into the admin editor' },
      { metric: 'Full-Stack', label: 'Backend API + frontend admin panel' },
    ],
    modules: [
      'Frontend Admin Panel & Page Builder',
      'Built-in SEO-Friendly Auto-Checker',
      'Localized Multi-Country Routing',
      'Lead Capture & Attribution APIs',
    ],
    tech: ['Python', 'FastAPI', 'Django REST', 'PostgreSQL', 'Redis', 'Next.js', 'AWS'],
    liveUrl: 'https://www.ahzassociates.com/',
    liveLabel: 'Visit ahzassociates.com',
  },
  {
    id: 'multi-tenant-crm',
    index: '02',
    title: 'Multi-Tenant CRM & Finance Platform',
    organization: 'MH Global Group · AHZ Associates',
    period: '2026 – Present',
    category: 'ahz-suite',
    categoryLabel: 'AHZ In-House Suite',
    featured: true,
    summary:
      'Microservices-based in-house replacement for HubSpot CRM running on AWS EKS with auto-scaling—unifying lead operations, Meta & Google Ads marketing automation, dynamic reporting, and finance across millions of records and 1,000+ global users.',
    challenge:
      'Off-the-shelf HubSpot CRM could not flexibly model multi-country education workflows, paid ad lead capture from Meta and Google, cross-entity finance settlements, or elastic traffic scaling across peak global intake seasons.',
    solution: [
      'Replaced HubSpot CRM with a microservices-based multi-tenant platform spanning CRM, marketing automation, student applications, partner attribution, HRM, payroll, and accounting.',
      'Designed fine-grained per-API RBAC authorization where every endpoint validates distinct permissions across Counselors, Directors, CREs, BDEs, and students—using Redis caching for low-latency checks and RabbitMQ Pub/Sub to broadcast real-time permission updates and cache invalidation across microservices.',
      'Deployed and operated services hands-on with Amazon EKS auto-scaling and core AWS infrastructure (EC2, ECS, EKS, S3, RDS, IAM, VPC, CloudWatch) to keep performance steady during traffic spikes.',
      'Integrated a dedicated Marketing module connecting Meta (Facebook) and Google Ads for ad generation, Facebook lead form creation directly from the CRM, and automated capture and routing of incoming ad leads.',
    ],
    outcomes: [
      { metric: 'Millions', label: 'Leads managed in PostgreSQL' },
      { metric: '1,000+', label: 'Active users across global offices' },
      { metric: 'EKS + AWS', label: 'Microservices with auto-scaling' },
    ],
    roles: ['Counselor', 'Director', 'CRE', 'BDE', 'International Students', 'External Partners'],
    modules: [
      'Per-API RBAC (Redis + RabbitMQ Pub/Sub)',
      'Marketing Hub (Meta & Google Ads, FB Forms)',
      'Dynamic Report Builder',
      'Multi-Tenant Finance & Accounting',
    ],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'RabbitMQ', 'AWS EKS Auto-Scaling', 'Meta Graph API', 'Google Ads API'],
  },
  {
    id: 'ai-passport-intelligence',
    index: '03',
    title: 'AI Passport Extraction & Document Intelligence',
    organization: 'MH Global Group · AHZ Associates',
    period: '2026 – Present',
    category: 'ai',
    categoryLabel: 'AI & Automation',
    summary:
      'Automated passport upload-to-database extraction pipeline and RAG-based internal knowledge systems eliminating manual data entry across global admissions teams.',
    challenge:
      'Counselors and compliance officers spent significant time manually transcribing passport details and academic documents into the CRM, introducing delays and entry errors.',
    solution: [
      'Built an asynchronous AI document pipeline accepting passport uploads, running OCR and LLM-guided structured extraction, and persisting validated fields directly into the database.',
      'Integrated confidence checks and review workflows so staff could confirm extracted identity fields cleanly before advancing applications.',
      'Developed RAG-based knowledge retrieval services giving internal teams instant contextual answers grounded in consultancy documentation.',
    ],
    outcomes: [
      { metric: 'Automated', label: 'Passport upload to structured DB fields' },
      { metric: 'Async', label: 'Non-blocking queue-backed AI processing' },
      { metric: 'RAG', label: 'Internal knowledge & document search' },
    ],
    modules: [
      'Passport Upload & Preprocessing',
      'Structured Text-to-DB Extraction',
      'RAG Knowledge Retrieval',
      'Async Worker Pipelines',
    ],
    tech: ['Python', 'OpenAI API', 'LangChain', 'LangGraph', 'pgvector', 'PostgreSQL', 'Celery', 'AWS S3'],
  },
  {
    id: 'connected-inhouse-suite',
    index: '04',
    title: 'Compliance App, Portals & MIE English LMS',
    organization: 'MH Global Group · In-House Ecosystem',
    period: '2026 – Present',
    category: 'ahz-suite',
    categoryLabel: 'AHZ In-House Suite',
    summary:
      'Interconnected suite of in-house web applications extending the CRM core across compliance verification, student self-service, partner collaboration, and language learning.',
    challenge:
      'Student acquisition, compliance auditing, partner coordination, and English preparation were tightly coupled operationally—requiring shared identity, consistent APIs, and single-source-of-truth records.',
    solution: [
      'Designed shared backend services and event-driven hooks connecting the Compliance Management App, Student Portal, and Connected Partner Portal directly to the CRM.',
      'Contributed to MIE English LMS as part of the unified in-house product suite, maintaining consistent RBAC, API contracts, and observability standards.',
      'Applied centralized structured logging, distributed tracing, and Redis caching across services to improve reliability and incident response.',
    ],
    outcomes: [
      { metric: '4 Apps', label: 'Compliance, Student, Partner & LMS' },
      { metric: 'In-House', label: 'End-to-end owned architecture' },
      { metric: 'Unified', label: 'Shared RBAC, APIs & audit trails' },
    ],
    modules: [
      'Compliance Management App',
      'Student Self-Service Portal',
      'Connected Partner Management',
      'MIE English LMS',
    ],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'OpenTelemetry', 'SigNoz', 'React', 'Next.js'],
  },
  {
    id: 'blens-ai-erp',
    index: '05',
    title: 'Blens.ai AI Assistant, Custom CRM & ERP',
    organization: 'Techknowgram Ltd',
    period: '2024 – 2025',
    category: 'ai',
    categoryLabel: 'AI & Automation',
    summary:
      'Enterprise AI assistant platform with vector search and automated executive reporting alongside custom CRM, ERP, and warehouse management backends.',
    challenge:
      'Enterprise stakeholders needed conversational access to internal documents, scheduled executive reports, and reliable custom CRM and ERP modules for customer, inventory, and supplier operations.',
    solution: [
      'Engineered RAG pipelines, semantic search, vector retrieval, conversation memory, and automated executive reporting for Blens.ai.',
      'Built custom CRM and ERP backend solutions, including the Fashion ERP & Warehouse Management System covering customer pipelines, inventory, warehouse, supplier, and purchasing workflows.',
      'Built asynchronous workflow automation handling AI pipelines, intelligent email management, meeting scheduling, and scheduled notifications.',
    ],
    outcomes: [
      { metric: 'Blens.ai', label: 'Enterprise AI assistant & RAG suite' },
      { metric: 'Custom CRM', label: 'Tailored business & workflow modules' },
      { metric: 'ERP & WMS', label: 'Inventory, warehouse & supplier core' },
    ],
    modules: [
      'Document Analysis & Semantic Search',
      'Custom CRM Workflows',
      'Automated Executive Reporting',
      'Fashion ERP & Warehouse Management',
    ],
    tech: ['Python', 'OpenAI API', 'LangChain', 'PostgreSQL', 'Elasticsearch', 'Redis', 'Celery', 'Google Calendar API'],
  },
  {
    id: 'bnpl-fintech',
    index: '06',
    title: 'BNPL Fintech & School Management System',
    organization: 'Excode',
    period: '2022 – 2024',
    category: 'fintech-erp',
    categoryLabel: 'Fintech & ERP',
    summary:
      'Production-grade backend systems for Buy Now Pay Later (BNPL), installment financing, partner settlements, and a full-featured School Management System.',
    challenge:
      'Financial transactions, loan schedules, multi-party settlements, and academic administration required strict transactional integrity, auditable ledgers, and fine-grained multi-role access control.',
    solution: [
      'Designed core financial workflows covering installment schedules, loan management, partner settlements, payment gateway integrations, and financial reporting.',
      'Developed backend modules for the School Management System supporting student and staff administration, attendance, fee tracking, and role-based portals.',
      'Implemented full audit trails, idempotent transaction processing, and secure authentication using RBAC, JWT, and phone/email verification.',
    ],
    outcomes: [
      { metric: 'BNPL', label: 'Installment & loan lifecycle engine' },
      { metric: 'School ERP', label: 'Academic, student & fee workflows' },
      { metric: 'RBAC', label: 'JWT & verified multi-role security' },
    ],
    modules: [
      'Installment & Loan Management',
      'Partner Settlements Engine',
      'School Management System',
      'Audit Trails & Reporting',
    ],
    tech: ['Python', 'Django REST', 'PostgreSQL', 'MySQL', 'Stripe', 'Docker', 'AWS'],
  },
];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'mh-global',
    company: 'MH Global Group',
    role: 'Software, AI & Forward Deployed Engineer',
    location: 'Dhaka, Bangladesh',
    period: '2026 – Present',
    context: 'In-house product suite including AHZ Associates',
    externalUrl: 'https://www.ahzassociates.com/',
    externalLabel: 'ahzassociates.com',
    bullets: [
      'Operated as a forward deployed engineer—sitting directly with stakeholders, regional directors, counselors, CREs, BDEs, and leadership across countries to unpack business problems, translate them into practical technical solutions, and ship production workflows, fixes, and integrations end-to-end.',
      'Built and maintained both the backend and frontend admin panel for the AHZ Associates dynamic CMS (ahzassociates.com), enabling SEO and content teams to publish easily with a built-in SEO-friendly auto-checker and real-time CRM lead capture.',
      'Architected the microservices-based multi-tenant CRM & Finance web platform replacing HubSpot CRM, handling millions of leads and 1,000+ active users across Counselor, Director, CRE, BDE, and international student roles.',
      'Designed per-API RBAC authorization enforcing distinct endpoint-level permissions across microservices, using Redis caching for fast lookups and RabbitMQ Pub/Sub for real-time permission sync and cache invalidation.',
      'Hands-on deployment and scaling of CRM microservices using Amazon EKS auto-scaling and AWS services (EC2, ECS, EKS, S3, RDS, IAM, VPC, CloudWatch) to maintain reliability through peak intake workloads.',
      'Built the CRM Marketing module integrating Meta (Facebook) and Google Ads for ad generation, in-app Facebook lead form creation, and automated capture and routing of ad-generated leads.',
      'Delivered a dynamic report builder for custom executive and branch analytics alongside automated CRM workflow orchestration for leads, applications, partners, HRM, payroll, and accounting.',
      'Implemented AI document intelligence pipelines including passport upload-to-structured text extraction directly into the database, plus RAG-based internal knowledge systems.',
      'Engineered across the connected in-house product suite spanning the Compliance Management App, Student Portal, Connected Partner Management, and MIE English LMS.',
      'Led technical planning, system design, PR reviews, mentoring of junior engineers, PostgreSQL query optimization, Redis caching, centralized logging, and distributed tracing.',
    ],
    keySystems: [
      'AHZ Dynamic CMS',
      'Multi-Tenant CRM & Finance',
      'Meta & Google Ads Hub',
      'AI Passport Extraction',
      'Compliance App',
      'Student Portal',
      'Partner Portal',
      'MIE English LMS',
    ],
  },
  {
    id: 'techknowgram',
    company: 'Techknowgram Ltd',
    role: 'Software & AI Engineer',
    location: 'Dhaka, Bangladesh',
    period: '2024 – 2025',
    bullets: [
      'Designed and developed custom CRM, ERP, and enterprise AI solutions, including the Blens.ai Enterprise AI Assistant Platform and Fashion ERP & Warehouse Management System.',
      'Implemented AI-powered enterprise intelligence covering document analysis, semantic search, vector retrieval, conversation memory, RAG workflows, and automated executive reporting.',
      'Architected asynchronous processing and workflow automation for AI pipelines, email processing, notifications, and scheduled reporting.',
      'Built enterprise productivity integrations for intelligent email management, meeting scheduling, and automated business processes.',
      'Improved backend performance and reliability through database optimization, caching, indexing, centralized logging, and production debugging across inventory, warehouse, supplier, purchasing, and reporting modules.',
    ],
    keySystems: ['Blens.ai Platform', 'Custom CRM', 'Fashion ERP & WMS', 'Executive Reporting'],
  },
  {
    id: 'excode',
    company: 'Excode',
    role: 'Backend Developer',
    location: 'Remote',
    period: '2022 – 2024',
    bullets: [
      'Designed and developed production-grade backend systems for education and fintech platforms, including a School Management System, Buy Now Pay Later (BNPL), and financial transaction systems.',
      'Built financial workflows supporting installment payments, loan management, partner settlements, transaction processing, payment integrations, audit trails, and financial reporting.',
      'Implemented secure authentication and authorization using RBAC, JWT, phone/email verification, and workflow-based access control.',
      'Integrated payment gateways, cloud document management, notification services, and third-party APIs to automate business and financial workflows.',
    ],
    keySystems: ['School Management System', 'BNPL Platform', 'Settlement Engine', 'Payment Integrations'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    domain: 'Languages',
    items: ['Python', 'TypeScript', 'Golang'],
  },
  {
    domain: 'Backend & APIs',
    items: ['FastAPI', 'Django REST Framework', 'REST APIs', 'GraphQL', 'WebSockets', 'gRPC', 'JWT', 'OAuth 2.0', 'Async Programming'],
  },
  {
    domain: 'Architecture & Design',
    items: ['Microservices', 'Event-Driven Architecture', 'Pub/Sub', 'System Design (HLD/LLD)', 'Multi-Tenant SaaS', 'API Design', 'Database Design', 'Background Jobs'],
  },
  {
    domain: 'Databases & Search',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Elasticsearch', 'Supabase', 'pgvector'],
  },
  {
    domain: 'Messaging & Distributed',
    items: ['RabbitMQ', 'Kafka', 'Celery', 'Cron Jobs', 'Message Queues'],
  },
  {
    domain: 'AI & LLM Engineering',
    items: ['OpenAI API', 'LangChain', 'LangGraph', 'RAG', 'AI Agents', 'Document Processing', 'Semantic Search', 'Vector Search', 'Prompt Engineering', 'Llama Models'],
  },
  {
    domain: 'Cloud & DevOps',
    items: ['AWS (EC2, ECS, EKS, S3, RDS, IAM, VPC, CloudWatch)', 'Amazon EKS Auto-Scaling', 'Docker', 'Kubernetes', 'GitHub Actions (CI/CD)', 'Terraform', 'NGINX', 'Linux'],
  },
  {
    domain: 'Observability & Integrations',
    items: ['OpenTelemetry', 'SigNoz', 'Structured Logging', 'Distributed Tracing', 'Query Optimization', 'Meta Graph API', 'Google Ads API', 'Google Calendar API', 'Gmail API', 'Stripe', 'WhatsApp API'],
  },
  {
    domain: 'Frontend',
    items: ['React', 'Next.js', 'HTML', 'CSS'],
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

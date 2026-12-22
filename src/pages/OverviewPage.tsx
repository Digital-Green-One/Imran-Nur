import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { PROFILE, PROOF_METRICS } from '../data/portfolioData';
import { EcosystemMap } from '../components/EcosystemMap';
import type { PageRoute } from '../types/navigation';

interface OverviewPageProps {
  onNavigate: (page: PageRoute) => void;
}

const DIRECTORY_ITEMS: {
  page: PageRoute;
  index: string;
  title: string;
  description: string;
  meta: string;
}[] = [
  {
    page: 'work',
    index: '01',
    title: 'Case Studies',
    description:
      'AHZ Associates CMS & admin panel, microservices CRM (3× throughput, 10M+ Elasticsearch), Bolt.new-style AI SaaS, and a LangGraph/MCP personal platform.',
    meta: '7 production & AI systems',
  },
  {
    page: 'experience',
    index: '02',
    title: 'Experience',
    description:
      'Software, AI, and forward deployed engineering across MH Global Group, TechKnowGram Ltd, and ExCode spanning SaaS, AI, ERP, and fintech.',
    meta: '4.5+ years · 2022 – Present',
  },
  {
    page: 'skills',
    index: '03',
    title: 'Skills & Stack',
    description:
      'Python, TypeScript, Golang, FastAPI, DRF, Node.js, Elasticsearch, Redis, RabbitMQ, multi-provider LLMs, LangGraph, MCP, AWS EKS/Helm, and Terraform.',
    meta: '7 engineering domains',
  },
  {
    page: 'education',
    index: '04',
    title: 'Education & Resume',
    description:
      'M.Sc. in Cyber Security and B.Sc. in Computer Science from World University of Bangladesh, plus downloadable CV.',
    meta: 'View or download PDF',
  },
];

export function OverviewPage({ onNavigate }: OverviewPageProps) {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-12 pb-20 lg:px-8 lg:pt-16 lg:pb-24">
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Typographic Anchor */}
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-line bg-surface ring-1 ring-inset ring-black/[0.03] sm:h-[72px] sm:w-[72px]">
                <img
                  src={PROFILE.portrait}
                  alt="Portrait of Imran Nur"
                  referrerPolicy="no-referrer"
                  className="h-full w-full origin-[50%_34%] scale-[1.4] object-cover object-[50%_20%]"
                />
              </div>
              <div className="min-w-0">
                <p className="font-display text-base font-semibold tracking-tight text-ink">
                  {PROFILE.name}
                </p>
                <p className="mt-0.5 text-xs font-medium text-ink-subtle">
                  <span>{PROFILE.role}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span>Dhaka, Bangladesh</span>
                </p>
              </div>
            </div>

            <h1
              className="mt-5 text-[clamp(2.35rem,4.6vw,3.85rem)] font-bold leading-[1.06] tracking-[-0.03em] text-ink"
              style={{ textWrap: 'balance' }}
            >
              Enterprise systems, built for millions of leads.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.7] text-ink-muted sm:text-[17px]">
              Working as a forward deployed engineer, I sit down with stakeholders to turn
              real business problems into scalable technical solutions—shipping multi-tenant
              CRMs, dynamic CMS platforms, fintech engines, and AI document intelligence,
              most recently powering{' '}
              <a
                href={PROFILE.ahzUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                AHZ Associates
              </a>{' '}
              and its global in-house ecosystem.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent whitespace-nowrap shrink-0"
              >
                Explore Case Studies
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={PROFILE.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Resume PDF
              </a>
            </div>
          </div>

          <div className="mt-10 border-t border-line pt-6">
            <p className="text-xs font-medium text-ink-subtle">Primary focus</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Python · TypeScript · Golang · FastAPI · Django REST · Elasticsearch ·
              Redis · RabbitMQ · AWS EKS (Helm) · LangGraph &amp; MCP
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-ink hover:text-accent whitespace-nowrap shrink-0"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-ink hover:text-accent whitespace-nowrap shrink-0"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.ahzUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-ink hover:text-accent whitespace-nowrap shrink-0"
              >
                ahzassociates.com
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Interactive Architecture Visual */}
        <div className="lg:col-span-6">
          <EcosystemMap />
        </div>
      </div>

      {/* Full-width 4-Column Proof Strip */}
      <div className="mt-12 grid grid-cols-1 border-y border-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
        {PROOF_METRICS.map((item, idx) => (
          <div
            key={item.value}
            className={`py-6 ${idx > 0 ? 'border-t border-line sm:border-t-0' : ''} ${
              idx % 2 === 1 ? 'sm:border-l sm:border-line sm:pl-6' : ''
            } ${idx >= 2 ? 'sm:border-t sm:border-line lg:border-t-0' : ''} ${
              idx > 0 ? 'lg:border-l lg:border-line lg:px-6' : 'lg:pr-6'
            }`}
          >
            <p className="font-display text-3xl font-semibold tracking-tight text-ink tabular-nums">
              {item.value}
            </p>
            <p className="mt-1.5 text-sm leading-snug text-ink-muted">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Forward Deployed Engineer Approach */}
      <div className="mt-16 border-b border-line pb-14">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-ink-subtle">How I Work</p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            From stakeholder problem to production system
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="border-t border-line pt-5">
            <p className="font-mono text-xs text-accent tabular-nums">01</p>
            <h3 className="mt-2 text-base font-semibold text-ink">
              Talk to stakeholders
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Embed directly with directors, sales, counselors, compliance, and leadership
              to uncover the real operational bottleneck—not just a feature ticket.
            </p>
          </div>
          <div className="border-t border-line pt-5">
            <p className="font-mono text-xs text-accent tabular-nums">02</p>
            <h3 className="mt-2 text-base font-semibold text-ink">
              Translate into architecture
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Turn business rules and constraints into practical data models, API contracts,
              multi-tenant RBAC, AI pipelines, or third-party ad integrations.
            </p>
          </div>
          <div className="border-t border-line pt-5">
            <p className="font-mono text-xs text-accent tabular-nums">03</p>
            <h3 className="mt-2 text-base font-semibold text-ink">
              Ship &amp; own in production
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Build, deploy, monitor, and iterate directly with the people using the software
              every day until the business problem is actually solved.
            </p>
          </div>
        </div>
      </div>

      {/* Portfolio Page Directory */}
      <div className="mt-14">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            Explore portfolio sections
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="text-sm font-medium text-accent underline-offset-4 hover:underline whitespace-nowrap shrink-0"
          >
            Get in touch
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {DIRECTORY_ITEMS.map((item) => (
            <button
              key={item.page}
              type="button"
              onClick={() => onNavigate(item.page)}
              className="group flex flex-col justify-between rounded-lg border border-line bg-surface p-6 text-left transition-colors duration-150 hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-4 text-xs text-ink-subtle">
                  <span className="font-mono tabular-nums">{item.index}</span>
                  <span>{item.meta}</span>
                </div>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink group-hover:text-accent">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink group-hover:text-accent">
                Open page
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

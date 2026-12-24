import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  CASE_STUDIES,
  CaseStudy,
  CaseStudyCategory,
  PROFILE,
} from '../data/portfolioData';
import type { PageRoute } from '../types/navigation';

const FILTER_OPTIONS: { value: CaseStudyCategory; label: string }[] = [
  { value: 'all', label: 'All Systems' },
  { value: 'ahz-suite', label: 'AHZ In-House Suite' },
  { value: 'ai', label: 'AI & Automation' },
  { value: 'fintech-erp', label: 'Fintech & ERP' },
];

interface WorkPageProps {
  onSelectStudy: (study: CaseStudy) => void;
  onNavigate: (page: PageRoute) => void;
}

export function WorkPage({ onSelectStudy, onNavigate }: WorkPageProps) {
  const [selectedFilter, setSelectedFilter] = useState<CaseStudyCategory>('all');

  const filteredStudies =
    selectedFilter === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.category === selectedFilter);

  return (
    <section className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
      <div className="flex flex-col gap-6 border-b border-line pb-10 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-ink-subtle">Selected Engineering Work</p>
          <h1
            className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            Production platforms &amp; AI systems
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Production platforms and personal AI systems—from a HubSpot-replacement
            microservices CRM (3× throughput, 10M+ Elasticsearch) and AHZ Associates CMS to
            a Bolt.new-style AI SaaS backend, BNPL fintech, and a LangGraph/MCP org platform.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter case studies by category"
          className="flex flex-wrap items-center gap-1 self-start rounded-lg bg-surface-subtle p-1 md:self-auto"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = selectedFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedFilter(option.value)}
                className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  active ? 'bg-surface text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {filteredStudies.map((study) => (
          <article
            key={study.id}
            className={`flex flex-col justify-between rounded-lg border p-7 transition-colors duration-150 sm:p-8 ${
              study.featured && selectedFilter === 'all'
                ? 'border-line-strong bg-surface hover:border-ink'
                : 'border-line bg-surface hover:border-line-strong'
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-subtle">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-mono tabular-nums">{study.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{study.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{study.period}</span>
                </div>
                {study.liveUrl && (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-accent hover:underline whitespace-nowrap shrink-0"
                  >
                    Live site
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>

              <h2 className="mt-4 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                {study.title}
              </h2>
              <p className="mt-1 text-xs font-medium text-ink-subtle">{study.organization}</p>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                {study.summary}
              </p>

              <div className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-5">
                {study.outcomes.map((outcome) => (
                  <div key={outcome.label}>
                    <p className="font-display text-base font-semibold tracking-tight text-ink tabular-nums">
                      {outcome.metric}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-ink-subtle">
                      {outcome.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 flex items-end justify-between gap-4 border-t border-line pt-5">
              <p className="min-w-0 flex-1 font-mono text-[11px] leading-relaxed text-ink-subtle">
                {study.tech.slice(0, 5).join(' · ')}
              </p>
              <a
                href={`#/work/${study.slug}`}
                onClick={(event) => {
                  event.preventDefault();
                  onSelectStudy(study);
                }}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors duration-150 hover:text-accent-hover whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Read case study
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* In-House Ecosystem Summary */}
      <div className="mt-14 border-t border-line pt-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs text-ink-subtle">In-House Product Ownership</p>
            <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink">
              Built end-to-end as connected internal software
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:col-span-8">
            <div>
              <p className="text-sm font-semibold text-ink">Dynamic CMS &amp; Lead Generation</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                Powering{' '}
                <a
                  href={PROFILE.ahzUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline-offset-4 hover:underline"
                >
                  ahzassociates.com
                </a>{' '}
                with both backend APIs and a frontend admin panel featuring easy publishing
                for SEO and content creators, a built-in SEO-friendly auto-checker, localized
                funnels, and real-time CRM lead capture.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">
                HubSpot Replacement &amp; Global Roles
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                Microservices CRM &amp; finance core on AWS EKS (Helm &amp; auto-scaling) with
                Elasticsearch (10M+ records), per-API RBAC (RabbitMQ Pub/Sub + scheduled reconciliation),
                Metabase-style reporting, and Meta/Google Ads lead capture.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">
                AI Passport-to-Database Extraction
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                Automated passport upload OCR and LLM extraction writing validated applicant
                records directly into PostgreSQL.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">
                Compliance, Portals &amp; Interview Prep
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                Integrated Compliance Management App, Student Portal, Connected Partner
                Management, and a CRM-connected student interview-preparation platform
                (in development)—all in-house.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Page Navigation Footer */}
      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="text-sm font-medium text-ink-muted hover:text-ink"
        >
          ← Back to Overview
        </button>
        <button
          type="button"
          onClick={() => onNavigate('experience')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
        >
          Next: Experience
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

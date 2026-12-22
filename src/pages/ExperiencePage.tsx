import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import type { PageRoute } from '../types/navigation';

interface ExperiencePageProps {
  onNavigate: (page: PageRoute) => void;
}

export function ExperiencePage({ onNavigate }: ExperiencePageProps) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
      <div className="max-w-2xl pb-10">
        <p className="font-mono text-xs text-ink-subtle">Career History</p>
        <h1
          className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-5xl"
          style={{ textWrap: 'balance' }}
        >
          Experience across enterprise SaaS, AI &amp; fintech
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          4.5+ years architecting and operating production backend systems, multi-tenant
          CRMs, Elasticsearch search layers, AI app-builder backends, ERP modules, and
          financial transaction workflows.
        </p>
      </div>

      <div className="divide-y divide-line border-t border-b border-line">
        {EXPERIENCE.map((entry) => (
          <div
            key={entry.id}
            className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-4">
              <p className="font-mono text-xs text-ink-subtle tabular-nums">
                {entry.period} · {entry.location}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
                {entry.company}
              </h2>
              <p className="mt-1 text-sm font-medium text-ink-muted">{entry.role}</p>
              {entry.context && (
                <p className="mt-2 text-xs leading-relaxed text-ink-subtle">{entry.context}</p>
              )}
              {entry.externalUrl && (
                <a
                  href={entry.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-accent underline-offset-4 hover:underline"
                >
                  {entry.externalLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            <div className="lg:col-span-8">
              <ul className="space-y-3 text-sm leading-[1.7] text-ink-muted sm:text-[15px]">
                {entry.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span
                      className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-ink-subtle"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 font-mono text-xs leading-relaxed text-ink-subtle">
                Key systems: {entry.keySystems.join(' · ')}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('work')}
          className="text-sm font-medium text-ink-muted hover:text-ink"
        >
          ← Previous: Case Studies
        </button>
        <button
          type="button"
          onClick={() => onNavigate('skills')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
        >
          Next: Skills
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

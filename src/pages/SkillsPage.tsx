import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';
import type { PageRoute } from '../types/navigation';

interface SkillsPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function SkillsPage({ onNavigate }: SkillsPageProps) {
  const [selectedDomain, setSelectedDomain] = useState<string>('All');

  const visibleGroups =
    selectedDomain === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.domain === selectedDomain);

  return (
    <section className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
      <div className="max-w-2xl pb-8">
        <p className="font-mono text-xs text-ink-subtle">Technical Stack</p>
        <h1
          className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-5xl"
          style={{ textWrap: 'balance' }}
        >
          Architecture, backend &amp; AI capabilities
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          Core languages, distributed systems tooling, database optimization, LLM workflows,
          cloud infrastructure, and third-party marketing and payment APIs used in production and personal projects.
        </p>
      </div>

      {/* Interactive domain filter bar */}
      <div className="flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter technical skills by domain"
          className="flex flex-wrap items-center gap-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedDomain === 'All'}
            onClick={() => setSelectedDomain('All')}
            className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              selectedDomain === 'All'
                ? 'bg-ink text-white'
                : 'bg-surface-subtle text-ink-muted hover:text-ink'
            }`}
          >
            All Domains
          </button>
          {SKILL_GROUPS.map((group) => {
            const active = selectedDomain === group.domain;
            return (
              <button
                key={group.domain}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDomain(group.domain)}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  active
                    ? 'bg-ink text-white'
                    : 'bg-surface-subtle text-ink-muted hover:text-ink'
                }`}
              >
                {group.domain}
              </button>
            );
          })}
        </div>
        <p className="font-mono text-xs text-ink-subtle tabular-nums whitespace-nowrap shrink-0">
          {visibleGroups.length} of {SKILL_GROUPS.length} domains
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {visibleGroups.map((group) => (
          <div key={group.domain} className="border-t border-line pt-5">
            <h2 className="text-base font-semibold text-ink">{group.domain}</h2>
            <p className="mt-3 text-sm leading-[1.8] text-ink-muted">
              {group.items.join(' · ')}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
        <button
          type="button"
          onClick={() => onNavigate('experience')}
          className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
        >
          ← Previous: Experience
        </button>
        <button
          type="button"
          onClick={() => onNavigate('education')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
        >
          Next: Education
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

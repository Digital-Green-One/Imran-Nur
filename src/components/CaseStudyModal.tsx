import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { CaseStudy } from '../data/portfolioData';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
}

export function CaseStudyModal({ study, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!study) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-line bg-surface p-6 sm:p-10"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-6 border-b border-line pb-6">
          <div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-ink-subtle">
              <span className="font-mono tabular-nums">{study.index}</span>
              <span aria-hidden="true">·</span>
              <span>{study.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{study.organization}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{study.period}</span>
            </div>
            <h2
              id="case-study-modal-title"
              className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
            >
              {study.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line text-ink-muted transition-colors duration-150 hover:border-ink hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Key outcomes row */}
        <div className="grid grid-cols-1 gap-6 border-b border-line py-6 sm:grid-cols-3">
          {study.outcomes.map((outcome) => (
            <div key={outcome.label}>
              <p className="font-display text-xl font-semibold tracking-tight text-ink tabular-nums">
                {outcome.metric}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">{outcome.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-7 space-y-7">
          <section>
            <h3 className="text-sm font-semibold text-ink">Context &amp; Challenge</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
              {study.challenge}
            </p>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-ink">Architecture &amp; Engineering</h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
              {study.solution.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {(study.modules || study.roles) && (
            <div className="grid grid-cols-1 gap-6 border-t border-line pt-6 sm:grid-cols-2">
              {study.modules && (
                <div>
                  <h3 className="text-sm font-semibold text-ink">Core Modules</h3>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-ink-muted">
                    {study.modules.map((mod) => (
                      <li key={mod}>{mod}</li>
                    ))}
                  </ul>
                </div>
              )}
              {study.roles && (
                <div>
                  <h3 className="text-sm font-semibold text-ink">Supported User Roles</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {study.roles.join(' · ')}
                  </p>
                </div>
              )}
            </div>
          )}

          <section className="border-t border-line pt-6">
            <h3 className="text-sm font-semibold text-ink">Technologies Used</h3>
            <p className="mt-2 font-mono text-xs leading-relaxed text-ink-muted">
              {study.tech.join(' · ')}
            </p>
          </section>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-line px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent whitespace-nowrap shrink-0"
          >
            Back to case studies
          </button>
          {study.liveUrl && (
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent whitespace-nowrap shrink-0"
            >
              {study.liveLabel ?? 'Visit live site'}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

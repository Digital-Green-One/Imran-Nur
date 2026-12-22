import { ArrowRight, ArrowUpRight, Download, FileText } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolioData';
import type { PageRoute } from '../types/navigation';

interface EducationPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function EducationPage({ onNavigate }: EducationPageProps) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
      <div className="max-w-2xl pb-10">
        <p className="font-mono text-xs text-ink-subtle">Education &amp; Credentials</p>
        <h1
          className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-5xl"
          style={{ textWrap: 'balance' }}
        >
          Academic background &amp; resume
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          Graduate specialization in Cyber Security paired with a Computer Science foundation,
          supporting secure RBAC, multi-tenant isolation, and auditable fintech engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="divide-y divide-line border-t border-b border-line">
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="py-8">
                <p className="font-mono text-xs text-ink-subtle tabular-nums">{edu.period}</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
                  {edu.degree}
                </h2>
                <p className="mt-1.5 text-sm text-ink-muted sm:text-[15px]">
                  {edu.institution} · {edu.location}
                </p>
              </div>
            ))}
          </div>
        </div>

        <aside className="flex flex-col justify-between rounded-lg border border-line bg-surface p-7 lg:col-span-5">
          <div>
            <FileText className="h-5 w-5 text-accent" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-semibold tracking-tight text-ink">
              Curriculum Vitae (PDF)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Download or open the latest PDF version of Imran Nur&apos;s resume covering
              4.5+ years of experience, technical stack, personal projects, and education.
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-3">
            <a
              href={PROFILE.resumePdf}
              download="Imran_Nur_Resume.pdf"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume PDF
            </a>
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border border-line bg-canvas px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Open in new tab
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
        <button
          type="button"
          onClick={() => onNavigate('skills')}
          className="text-sm font-medium text-ink-muted hover:text-ink"
        >
          ← Previous: Skills
        </button>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
        >
          Next: Contact
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

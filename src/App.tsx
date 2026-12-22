import { useCallback, useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CASE_STUDIES, CaseStudy, PROFILE } from './data/portfolioData';
import type { PageRoute } from './types/navigation';
import { CaseStudyModal } from './components/CaseStudyModal';
import { OverviewPage } from './pages/OverviewPage';
import { WorkPage } from './pages/WorkPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { SkillsPage } from './pages/SkillsPage';
import { EducationPage } from './pages/EducationPage';
import { ContactPage } from './pages/ContactPage';

const NAV_LINKS: { route: PageRoute; label: string }[] = [
  { route: 'overview', label: 'Overview' },
  { route: 'work', label: 'Case Studies' },
  { route: 'experience', label: 'Experience' },
  { route: 'skills', label: 'Skills' },
  { route: 'education', label: 'Education' },
];

const VALID_ROUTES: PageRoute[] = [
  'overview',
  'work',
  'experience',
  'skills',
  'education',
  'contact',
];

function parseHashRoute(): { page: PageRoute; study: CaseStudy | null } {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  const normalized = raw.toLowerCase();

  const workStudyMatch = normalized.match(/^work\/([^/?#]+)$/);
  if (workStudyMatch) {
    const slug = workStudyMatch[1];
    const matchedStudy =
      CASE_STUDIES.find((item) => item.slug.toLowerCase() === slug) ?? null;
    return { page: 'work', study: matchedStudy };
  }

  const page: PageRoute = VALID_ROUTES.includes(normalized as PageRoute)
    ? (normalized as PageRoute)
    : 'overview';
  return { page, study: null };
}

export default function App() {
  const initialRoute = parseHashRoute();
  const [activePage, setActivePage] = useState<PageRoute>(initialRoute.page);
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(initialRoute.study);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Track whether the modal was opened via an in-app navigation so closing it pops history cleanly.
  const studyPushedHistoryRef = useRef(false);

  const navigate = useCallback((page: PageRoute) => {
    studyPushedHistoryRef.current = false;
    setActivePage(page);
    setMobileMenuOpen(false);
    setActiveStudy(null);
    const targetHash = page === 'overview' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openStudy = useCallback((study: CaseStudy) => {
    studyPushedHistoryRef.current = true;
    setActivePage('work');
    setActiveStudy(study);
    setMobileMenuOpen(false);
    const targetHash = `#/work/${study.slug}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
  }, []);

  const closeStudy = useCallback(() => {
    if (studyPushedHistoryRef.current) {
      studyPushedHistoryRef.current = false;
      window.history.back();
      return;
    }
    setActiveStudy(null);
    if (window.location.hash !== '#/work') {
      window.location.hash = '#/work';
    }
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHashRoute();
      const wasPageChange = next.page !== activePage;
      setActivePage(next.page);
      setActiveStudy(next.study);
      setMobileMenuOpen(false);
      if (!next.study) {
        studyPushedHistoryRef.current = false;
      }
      if (wasPageChange) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [activePage]);

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#/"
            onClick={(event) => {
              event.preventDefault();
              navigate('overview');
            }}
            className="font-display text-lg font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {PROFILE.name}
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.route;
              return (
                <a
                  key={link.route}
                  href={link.route === 'overview' ? '#/' : `#/${link.route}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    navigate(link.route);
                  }}
                  className={`py-1 text-sm font-medium underline-offset-8 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                    isActive
                      ? 'text-ink underline decoration-accent decoration-2'
                      : 'text-ink-muted hover:text-ink hover:underline hover:decoration-line-strong'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action (+ mobile menu toggle on small screens) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#/contact"
              onClick={(event) => {
                event.preventDefault();
                navigate('contact');
              }}
              aria-current={activePage === 'contact' ? 'page' : undefined}
              className={`hidden rounded-md px-4 py-2 text-xs font-medium text-white transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent whitespace-nowrap shrink-0 sm:inline-flex ${
                activePage === 'contact' ? 'bg-accent' : 'bg-ink hover:bg-accent'
              }`}
            >
              Get in touch
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-surface text-ink transition-colors hover:border-line-strong md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-line bg-surface px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activePage === link.route;
                return (
                  <a
                    key={link.route}
                    href={link.route === 'overview' ? '#/' : `#/${link.route}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      navigate(link.route);
                    }}
                    className={`rounded-md px-2 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-accent-soft text-accent'
                        : 'text-ink-muted hover:bg-surface-subtle hover:text-ink'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <a
                href="#/contact"
                onClick={(event) => {
                  event.preventDefault();
                  navigate('contact');
                }}
                className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-md bg-ink px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent"
              >
                Get in touch
              </a>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">
        <div key={activePage} className="animate-page-enter">
          {activePage === 'overview' && <OverviewPage onNavigate={navigate} />}
          {activePage === 'work' && (
            <WorkPage onSelectStudy={openStudy} onNavigate={navigate} />
          )}
          {activePage === 'experience' && <ExperiencePage onNavigate={navigate} />}
          {activePage === 'skills' && <SkillsPage onNavigate={navigate} />}
          {activePage === 'education' && <EducationPage onNavigate={navigate} />}
          {activePage === 'contact' && <ContactPage onNavigate={navigate} />}
        </div>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-line bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div className="text-xs text-ink-subtle">
            <span className="font-medium text-ink">{PROFILE.name}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>{PROFILE.location}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span className="tabular-nums">© 2026</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-muted">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              GitHub
            </a>
            <a
              href={PROFILE.ahzUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              ahzassociates.com
            </a>
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              Resume PDF
            </a>
          </div>
        </div>
      </footer>

      <CaseStudyModal study={activeStudy} onClose={closeStudy} />
    </div>
  );
}

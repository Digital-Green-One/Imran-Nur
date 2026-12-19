import { FormEvent, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import type { PageRoute } from '../types/navigation';

interface ContactPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleInquirySubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Inquiry from ${senderName.trim() || 'Portfolio Visitor'}`
    );
    const body = encodeURIComponent(
      `${messageBody.trim()}\n\n—\n${senderName.trim()}\n${senderEmail.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setFormNotice('Opening your email client with a drafted message.');
  };

  return (
    <section className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="mb-6 w-36 overflow-hidden rounded-lg border border-line bg-surface ring-1 ring-inset ring-black/[0.03] sm:w-40">
            <img
              src={PROFILE.portrait}
              alt="Imran Nur Tanha"
              referrerPolicy="no-referrer"
              className="aspect-[4/5] w-full object-cover object-[50%_42%]"
            />
          </div>
          <p className="font-mono text-xs text-ink-subtle">Direct Contact</p>
          <h1
            className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-5xl"
            style={{ textWrap: 'balance' }}
          >
            Let&apos;s talk about your next system
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Open to senior backend, full-stack, AI, and forward deployed engineer roles,
            architecture consulting, and enterprise CRM/CMS platform builds.
          </p>

          <div className="mt-8 space-y-5 border-t border-line pt-6 text-sm">
            <div>
              <p className="text-xs text-ink-subtle">Email</p>
              <div className="mt-1.5 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 font-medium text-ink hover:text-accent"
                >
                  <Mail className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-3 py-1 text-xs font-medium text-ink-muted transition-colors duration-150 hover:border-ink hover:text-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <div>
              <p className="text-xs text-ink-subtle">Phone</p>
              <a
                href={`tel:${PROFILE.phoneHref}`}
                className="mt-1.5 inline-flex items-center gap-2 font-mono text-sm text-ink tabular-nums hover:text-accent"
              >
                <Phone className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
                {PROFILE.phone}
              </a>
            </div>

            <div>
              <p className="text-xs text-ink-subtle">Profiles</p>
              <div className="mt-1.5 flex flex-wrap items-center gap-5">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-ink hover:text-accent"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-ink hover:text-accent"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.ahzUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-ink hover:text-accent"
                >
                  ahzassociates.com
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-line bg-surface p-7 sm:p-9 lg:col-span-7">
          <h2 className="text-xl font-semibold tracking-tight text-ink">Send a message</h2>
          <p className="mt-1.5 text-sm text-ink-muted">
            Fills and opens a draft directly in your email client.
          </p>

          <form onSubmit={handleInquirySubmit} className="mt-6 space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="block text-xs font-medium text-ink-muted"
                >
                  Your name
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Jane Doe"
                  className="mt-1.5 w-full rounded-md border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle/70 transition-colors focus:border-accent focus:bg-surface focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="inquiry-email"
                  className="block text-xs font-medium text-ink-muted"
                >
                  Your email
                </label>
                <input
                  id="inquiry-email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="jane@company.com"
                  className="mt-1.5 w-full rounded-md border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle/70 transition-colors focus:border-accent focus:bg-surface focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="inquiry-message"
                className="block text-xs font-medium text-ink-muted"
              >
                Project or role details
              </label>
              <textarea
                id="inquiry-message"
                rows={5}
                required
                value={messageBody}
                onChange={(e) => setMessageBody(e.target.value)}
                placeholder="Share a brief note about the team, platform, or timeline..."
                className="mt-1.5 w-full resize-y rounded-md border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle/70 transition-colors focus:border-accent focus:bg-surface focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-ink px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent whitespace-nowrap shrink-0"
              >
                Send message
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              {formNotice && (
                <p className="text-xs text-ink-muted" role="status">
                  {formNotice}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>

      <div className="mt-14 border-t border-line pt-8">
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="text-sm font-medium text-ink-muted hover:text-ink"
        >
          ← Back to Overview
        </button>
      </div>
    </section>
  );
}

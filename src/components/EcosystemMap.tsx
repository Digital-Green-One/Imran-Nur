import { Fragment, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ECOSYSTEM_NODES } from '../data/portfolioData';

export function EcosystemMap() {
  const [activeId, setActiveId] = useState<string>('crm');
  const activeNode = ECOSYSTEM_NODES.find((node) => node.id === activeId) ?? ECOSYSTEM_NODES[1];

  const peripheralTop = ECOSYSTEM_NODES.filter((n) => ['cms', 'ai'].includes(n.id));
  const peripheralBottom = ECOSYSTEM_NODES.filter((n) =>
    ['compliance', 'portal', 'partner', 'interview-prep'].includes(n.id)
  );

  return (
    <div className="flex h-full flex-col justify-between rounded-lg border border-line bg-surface p-6 sm:p-7">
      <div>
        <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
          <div>
            <p className="font-mono text-xs text-ink-subtle">In-House Architecture</p>
            <h2 className="mt-1 text-lg font-semibold tracking-tight text-ink">
              AHZ Associates Unified Ecosystem
            </h2>
          </div>
          <span className="text-xs text-ink-subtle whitespace-nowrap shrink-0">
            Select a module
          </span>
        </div>

        <div className="mt-5 space-y-1.5">
          {/* Top Acquisition & AI Layer */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {peripheralTop.map((node) => {
              const selected = node.id === activeId;
              return (
                <button
                  key={node.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveId(node.id)}
                  className={`flex min-h-[60px] flex-col items-start justify-center rounded-md border px-4 py-3 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    selected
                      ? 'border-accent bg-accent-soft text-ink'
                      : 'border-line bg-canvas text-ink hover:border-line-strong hover:bg-surface-subtle'
                  }`}
                >
                  <span className="text-sm font-semibold whitespace-nowrap">{node.shortLabel}</span>
                  <span className="mt-0.5 font-mono text-[11px] text-ink-subtle whitespace-nowrap">
                    {node.shortMeta}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Subtle connector SVG */}
          <div className="flex justify-center" aria-hidden="true">
            <svg className="h-5 w-full max-w-[360px]" viewBox="0 0 360 20" fill="none">
              <path d="M90 0 V10 H180 V20" stroke="#C8CED8" strokeWidth="1" />
              <path d="M270 0 V10 H180 V20" stroke="#C8CED8" strokeWidth="1" />
            </svg>
          </div>

          {/* Core Hub */}
          <button
            type="button"
            aria-pressed={activeId === 'crm'}
            onClick={() => setActiveId('crm')}
            className={`flex w-full flex-col items-start justify-between gap-3 rounded-md border px-5 py-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:flex-row sm:items-center ${
              activeId === 'crm'
                ? 'border-ink bg-ink text-white'
                : 'border-line-strong bg-canvas text-ink hover:border-ink'
            }`}
          >
            <div className="min-w-0">
              <p className="text-base font-semibold tracking-tight">
                Multi-Tenant CRM &amp; Finance Core
              </p>
              <p
                className={`mt-1 text-xs leading-snug ${
                  activeId === 'crm' ? 'text-white/75' : 'text-ink-muted'
                }`}
              >
                AWS EKS (Helm) · 10M+ Elasticsearch · Meta &amp; Google Ads
              </p>
            </div>
            <div className="shrink-0 sm:text-right">
              <p
                className={`font-mono text-xs font-medium tabular-nums whitespace-nowrap ${
                  activeId === 'crm' ? 'text-white' : 'text-ink'
                }`}
              >
                1,000+ users
              </p>
              <p
                className={`mt-0.5 font-mono text-[10px] whitespace-nowrap ${
                  activeId === 'crm' ? 'text-white/60' : 'text-ink-subtle'
                }`}
              >
                Millions of leads
              </p>
            </div>
          </button>

          {/* Subtle connector SVG */}
          <div className="flex justify-center" aria-hidden="true">
            <svg className="h-5 w-full max-w-[440px]" viewBox="0 0 440 20" fill="none">
              <path d="M220 0 V10" stroke="#C8CED8" strokeWidth="1" />
              <path d="M55 10 H385" stroke="#C8CED8" strokeWidth="1" />
              <path
                d="M55 10 V20 M165 10 V20 M275 10 V20 M385 10 V20"
                stroke="#C8CED8"
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* Bottom Connected In-House Apps */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {peripheralBottom.map((node) => {
              const selected = node.id === activeId;
              return (
                <button
                  key={node.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveId(node.id)}
                  className={`flex min-h-[54px] flex-col items-center justify-center rounded-md border px-2.5 py-2 text-center text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    selected
                      ? 'border-accent bg-accent-soft font-semibold text-accent'
                      : 'border-line bg-canvas text-ink-muted hover:border-line-strong hover:text-ink'
                  }`}
                >
                  <span className="leading-snug">{node.shortLabel}</span>
                  {node.shortMeta && (
                    <span className="mt-0.5 font-mono text-[9px] font-normal text-ink-subtle">
                      {node.shortMeta}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Module Readout */}
      <div className="mt-6 border-t border-line pt-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="font-mono text-xs text-accent">{activeNode.layer}</p>
            <h3 className="mt-1 text-base font-semibold text-ink">{activeNode.title}</h3>
          </div>
          {activeNode.url && (
            <a
              href={activeNode.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-accent underline-offset-4 hover:underline whitespace-nowrap shrink-0"
            >
              {activeNode.urlLabel}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Crisp Pipeline Flow Line */}
        <div className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-1 rounded-md border border-line bg-canvas px-3 py-2 font-mono text-[11px] text-ink-muted">
          {activeNode.flow.map((step, index) => (
            <Fragment key={step}>
              <span className={index === activeNode.flow.length - 1 ? 'font-medium text-ink' : ''}>
                {step}
              </span>
              {index < activeNode.flow.length - 1 && (
                <ArrowRight className="h-3 w-3 shrink-0 text-ink-subtle" aria-hidden="true" />
              )}
            </Fragment>
          ))}
        </div>

        <p className="mt-3 text-sm leading-relaxed text-ink-muted">{activeNode.description}</p>
        <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-ink-muted">
          {activeNode.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-ink-subtle" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

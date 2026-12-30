import { ArrowRight, CalendarClock, Download, Sparkles, Users } from 'lucide-react';
import { buildBlueprintMarkdown, downloadTextFile, formatMoney, formatRange } from '../lib/format';
import type { CurrencyCode, EstimateResult } from '../types';

interface EstimatePanelProps {
  estimate: EstimateResult | null;
  loading: boolean;
  currency: CurrencyCode;
  exchangeRate: number;
  onProceedToBrief: () => void;
}

export function EstimatePanel({
  estimate,
  loading,
  currency,
  exchangeRate,
  onProceedToBrief,
}: EstimatePanelProps) {
  if (!estimate) {
    return (
      <aside className="rounded-[24px] bg-[#0B555B] p-6 text-white lg:sticky lg:top-[84px]">
        <div className="h-4 w-32 rounded bg-white/15" />
        <div className="mt-4 h-9 w-52 rounded bg-white/15" />
        <div className="mt-6 space-y-2.5">
          <div className="h-3.5 w-full rounded bg-white/10" />
          <div className="h-3.5 w-4/5 rounded bg-white/10" />
        </div>
      </aside>
    );
  }

  const rate = currency === 'INR' ? exchangeRate : 1;

  const handleDownloadDraft = () => {
    const markdown = buildBlueprintMarkdown(estimate, currency);
    downloadTextFile(`cynbit-blueprint-${estimate.pillar.id}.md`, markdown);
  };

  return (
    <aside className="overflow-hidden rounded-[24px] bg-[#0B555B] text-white lg:sticky lg:top-[84px] shadow-[0_20px_48px_rgba(11,85,91,0.18)]">
      {/* Header strip */}
      <div className="flex items-center justify-between gap-2 border-b border-white/12 px-6 py-4">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#A8DDE2]">
          Live Estimate Brief
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-2.5 py-0.5 font-mono text-[11px] font-medium text-white">
          <span
            className="animate-status-dot h-1.5 w-1.5 rounded-full bg-[#7AC7CF]"
            aria-hidden="true"
          />
          {estimate.confidenceLabel} confidence
        </span>
      </div>

      <div className="p-6">
        {/* Price */}
        <div className={`transition-opacity duration-200 ${loading ? 'opacity-55' : 'opacity-100'}`}>
          <p className="text-[12px] text-white/70">Indicative investment range ({currency})</p>
          <div className="mt-1 font-display text-[26px] font-bold leading-tight tracking-[-0.02em] text-white tabular-nums sm:text-[28px]">
            {formatRange(estimate, currency)}
          </div>
          <p className="mt-1 font-mono text-[12px] text-white/75 tabular-nums">
            Target midpoint:{' '}
            <span className="font-semibold text-[#F6D39A]">
              {formatMoney(
                currency === 'INR' ? estimate.targetCostINR : estimate.targetCostUSD,
                currency,
              )}
            </span>
          </p>
        </div>

        {/* Timeline & Pod */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-[16px] border border-white/12 bg-white/8 p-3.5">
            <div className="flex items-center gap-1.5 text-[11px] text-white/70">
              <CalendarClock className="h-3.5 w-3.5 text-[#7AC7CF]" />
              <span>Timeline</span>
            </div>
            <div className="mt-1 font-display text-[19px] font-bold text-white tabular-nums">
              {estimate.estimatedWeeks} weeks
            </div>
          </div>
          <div className="rounded-[16px] border border-white/12 bg-white/8 p-3.5">
            <div className="flex items-center gap-1.5 text-[11px] text-white/70">
              <Users className="h-3.5 w-3.5 text-[#F6D39A]" />
              <span>Pod Size</span>
            </div>
            <div className="mt-1 font-display text-[19px] font-bold text-white tabular-nums">
              {estimate.recommendedTeamSize} engineers
            </div>
          </div>
        </div>

        {/* Itemized ledger */}
        <div className="mt-5 border-t border-white/12 pt-4">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-white/60">
            <span>Itemized Breakdown</span>
            <span>Est. ({currency})</span>
          </div>
          <ul className="mt-2 divide-y divide-white/10 text-[13px]">
            {estimate.lineItems.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-3 py-2 text-white/90">
                <span className="truncate">{item.label}</span>
                <span className="shrink-0 font-mono text-[12px] font-medium text-white tabular-nums">
                  {formatMoney(item.costUSD * rate, currency)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Cynbit ecosystem synergy */}
        <div className="mt-5 rounded-[16px] border border-[#F6D39A]/25 bg-[#F6D39A]/12 p-4">
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#F6D39A]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Ecosystem Synergy</span>
          </div>
          <div className="mt-1.5 space-y-1.5">
            {estimate.synergies.map((syn) => (
              <p key={syn.product} className="text-[12px] leading-[1.5] text-white/90">
                <span className="font-bold text-white">{syn.product}:</span> {syn.benefit}
              </p>
            ))}
          </div>
        </div>

        {/* Stack */}
        <div className="mt-5 border-t border-white/12 pt-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-white/60">
            Suggested Stack
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {estimate.recommendedStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/15 bg-white/8 px-2.5 py-0.5 font-mono text-[10px] text-white/90"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* 4-Phase roadmap */}
        <div className="mt-5 border-t border-white/12 pt-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-white/60">
            Delivery Roadmap
          </p>
          <ol className="mt-2.5 space-y-2">
            {estimate.roadmap.map((phase) => (
              <li key={phase.phase} className="flex items-baseline justify-between gap-2 text-[12px]">
                <div className="flex min-w-0 items-baseline gap-2">
                  <span className="font-mono text-[11px] font-semibold text-[#7AC7CF]">
                    {phase.phase.replace('Phase ', 'P')}
                  </span>
                  <span className="truncate text-white/90">{phase.title}</span>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-white/65 tabular-nums">
                  {phase.weeks}
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* Actions */}
        <div className="mt-6 space-y-2.5">
          <button
            type="button"
            onClick={onProceedToBrief}
            className="bento-lift flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-[13px] font-bold uppercase tracking-[0.06em] text-[#0B555B] hover:bg-[#F6D39A] hover:text-[#14191A]"
          >
            <span>Generate Blueprint &amp; Submit</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={handleDownloadDraft}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-transparent px-4 py-2.5 text-[12px] font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/10"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download Draft Brief (.md)</span>
          </button>
        </div>
      </div>
    </aside>
  );
}

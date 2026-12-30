import { ArrowRight, CalendarClock, Download, Users } from 'lucide-react';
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
      <aside className="spec-card p-6 lg:sticky lg:top-[76px]">
        <div className="h-4 w-32 bg-[#ECE9E3]" />
        <div className="mt-4 h-9 w-52 bg-[#ECE9E3]" />
        <div className="mt-6 space-y-2.5">
          <div className="h-3.5 w-full bg-[#F3F1ED]" />
          <div className="h-3.5 w-5/6 bg-[#F3F1ED]" />
          <div className="h-3.5 w-3/4 bg-[#F3F1ED]" />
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
    <aside className="spec-card overflow-hidden lg:sticky lg:top-[76px]">
      {/* Header strip */}
      <div className="flex items-center justify-between gap-2 border-b border-[#D6D3CD] bg-[#F3F1ED] px-5 py-3">
        <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#1C1917]">
          Live Estimate Brief
        </span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-0.5 font-mono text-[11px] font-semibold ${
            estimate.confidenceLabel === 'High'
              ? 'border-[#15803D]/30 bg-[#DCFCE7] text-[#14532D]'
              : 'border-[#B45309]/30 bg-[#FEF3C7] text-[#78350F]'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              estimate.confidenceLabel === 'High' ? 'bg-[#15803D]' : 'bg-[#B45309]'
            }`}
            aria-hidden="true"
          />
          {estimate.confidenceLabel} confidence
        </span>
      </div>

      <div className="p-5">
        {/* Price */}
        <div className={`mech-transition ${loading ? 'opacity-50' : 'opacity-100'}`}>
          <p className="text-[12px] font-medium text-[#57534E]">
            Indicative investment range ({currency})
          </p>
          <div className="mt-1 font-mono text-[24px] font-semibold leading-tight tracking-[-0.02em] text-[#1C1917] tabular-nums">
            {formatRange(estimate, currency)}
          </div>
          <p className="mt-1 font-mono text-[12px] text-[#57534E] tabular-nums">
            Target midpoint:{' '}
            <span className="font-semibold text-[#1C1917]">
              {formatMoney(
                currency === 'INR' ? estimate.targetCostINR : estimate.targetCostUSD,
                currency,
              )}
            </span>
          </p>
        </div>

        {/* Timeline & Pod */}
        <div className="mt-4 grid grid-cols-2 border border-[#D6D3CD] rounded-[4px] divide-x divide-[#D6D3CD] bg-[#F9F8F6]">
          <div className="p-3">
            <div className="flex items-center gap-1.5 text-[12px] text-[#57534E]">
              <CalendarClock className="h-3.5 w-3.5 text-[#00288E]" />
              <span>Timeline</span>
            </div>
            <div className="mt-1 font-mono text-[16px] font-semibold text-[#1C1917] tabular-nums">
              {estimate.estimatedWeeks} weeks
            </div>
          </div>
          <div className="p-3">
            <div className="flex items-center gap-1.5 text-[12px] text-[#57534E]">
              <Users className="h-3.5 w-3.5 text-[#00288E]" />
              <span>Pod Size</span>
            </div>
            <div className="mt-1 font-mono text-[16px] font-semibold text-[#1C1917] tabular-nums">
              {estimate.recommendedTeamSize} engineers
            </div>
          </div>
        </div>

        {/* Itemized ledger */}
        <div className="mt-5 border-t border-[#ECE9E3] pt-4">
          <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#78716C]">
            <span>Itemized Breakdown</span>
            <span>Est. ({currency})</span>
          </div>
          <ul className="mt-2 divide-y divide-[#ECE9E3] text-[13px]">
            {estimate.lineItems.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-3 py-2 text-[#1C1917]"
              >
                <span className="truncate">{item.label}</span>
                <span className="shrink-0 font-mono text-[12px] font-medium text-[#1C1917] tabular-nums">
                  {formatMoney(item.costUSD * rate, currency)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Cynbit ecosystem synergy */}
        <div className="mt-5 rounded-[4px] border border-[#AC3400]/25 border-l-2 border-l-[#AC3400] bg-[#FFEDE8]/55 p-3.5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.05em] text-[#AC3400]">
            Cynbit Ecosystem Synergy
          </p>
          <div className="mt-1.5 space-y-1.5">
            {estimate.synergies.map((syn) => (
              <p key={syn.product} className="text-[13px] leading-[1.45] text-[#5D1800]">
                <span className="font-semibold text-[#1C1917]">{syn.product}:</span> {syn.benefit}
              </p>
            ))}
          </div>
        </div>

        {/* Stack */}
        <div className="mt-5 border-t border-[#ECE9E3] pt-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#78716C]">
            Suggested Architecture Stack
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {estimate.recommendedStack.map((tech) => (
              <span
                key={tech}
                className="rounded-[4px] border border-[#D6D3CD] bg-[#F3F1ED] px-2 py-0.5 font-mono text-[11px] text-[#1C1917]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* 4-Phase roadmap */}
        <div className="mt-5 border-t border-[#ECE9E3] pt-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#78716C]">
            Delivery Roadmap
          </p>
          <ol className="mt-2.5 space-y-2">
            {estimate.roadmap.map((phase) => (
              <li
                key={phase.phase}
                className="flex items-baseline justify-between gap-2 text-[13px]"
              >
                <div className="flex items-baseline gap-2 min-w-0">
                  <span className="font-mono text-[11px] font-semibold text-[#00288E]">
                    {phase.phase.replace('Phase ', 'P')}
                  </span>
                  <span className="truncate font-medium text-[#1C1917]">{phase.title}</span>
                </div>
                <span className="shrink-0 font-mono text-[12px] text-[#57534E] tabular-nums">
                  {phase.weeks}
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* Actions */}
        <div className="mt-6 space-y-2">
          <button
            type="button"
            onClick={onProceedToBrief}
            className="mech-transition flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#00288E] px-4 py-2.5 text-[14px] font-medium text-white hover:bg-[#1E40AF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00288E] focus-visible:ring-offset-2"
          >
            <span>Generate Blueprint &amp; Submit</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={handleDownloadDraft}
            className="mech-transition flex w-full items-center justify-center gap-2 rounded-[4px] border border-[#78716C] bg-white px-4 py-2 text-[13px] font-medium text-[#1C1917] hover:border-[#1C1917] hover:bg-[#F9F8F6]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download Draft Brief (.md)</span>
          </button>
        </div>
      </div>
    </aside>
  );
}

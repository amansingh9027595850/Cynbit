import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Download,
  Sparkles,
  Users,
} from 'lucide-react';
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
      <aside className="glass-panel rounded-2xl p-6 lg:sticky lg:top-24">
        <div className="h-6 w-36 animate-pulse rounded bg-slate-800" />
        <div className="mt-4 h-10 w-56 animate-pulse rounded bg-slate-800" />
        <div className="mt-6 space-y-3">
          <div className="h-4 w-full animate-pulse rounded bg-slate-800/70" />
          <div className="h-4 w-4/5 animate-pulse rounded bg-slate-800/70" />
          <div className="h-4 w-3/4 animate-pulse rounded bg-slate-800/70" />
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
    <aside className="glass-panel rounded-2xl p-5 sm:p-6 lg:sticky lg:top-24">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-cyan-300">
          Live Estimate Brief
        </span>
        <span
          className={`rounded-full border px-2 py-0.5 font-mono text-[10px] ${
            estimate.confidenceLabel === 'High'
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
              : 'border-amber-500/40 bg-amber-500/10 text-amber-300'
          }`}
        >
          {estimate.confidenceLabel} confidence
        </span>
      </div>

      <div className={`mt-4 transition-opacity ${loading ? 'opacity-60' : 'opacity-100'}`}>
        <p className="text-xs text-slate-400">Indicative Investment Range ({currency})</p>
        <div className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {formatRange(estimate, currency)}
        </div>
        <p className="mt-1 font-mono text-[11px] text-slate-400">
          Target midpoint:{' '}
          <span className="text-slate-200">
            {formatMoney(currency === 'INR' ? estimate.targetCostINR : estimate.targetCostUSD, currency)}
          </span>
        </p>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <CalendarClock className="h-3.5 w-3.5 text-cyan-300" />
            <span>Timeline</span>
          </div>
          <div className="mt-1 font-display text-lg font-semibold text-white">
            {estimate.estimatedWeeks} weeks
          </div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Users className="h-3.5 w-3.5 text-violet-300" />
            <span>Pod Size</span>
          </div>
          <div className="mt-1 font-display text-lg font-semibold text-white">
            {estimate.recommendedTeamSize} engineers
          </div>
        </div>
      </div>

      {/* Itemized breakdown */}
      <div className="mt-5 border-t border-slate-800/80 pt-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Itemized Breakdown
        </h3>
        <ul className="mt-2.5 max-h-48 space-y-2 overflow-y-auto pr-1 text-xs">
          {estimate.lineItems.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-2 text-slate-300">
              <span className="truncate">{item.label}</span>
              <span className="shrink-0 font-mono text-slate-200">
                {formatMoney(item.costUSD * rate, currency)}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Cynbit product synergy */}
      <div className="mt-5 rounded-xl border border-cyan-500/25 bg-cyan-500/5 p-3.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-cyan-200">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Cynbit Ecosystem Synergy</span>
        </div>
        <div className="mt-2 space-y-2">
          {estimate.synergies.map((syn) => (
            <div key={syn.product} className="text-xs leading-relaxed">
              <span className="font-semibold text-white">{syn.product}:</span>{' '}
              <span className="text-slate-300">{syn.benefit}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended stack */}
      <div className="mt-5 border-t border-slate-800/80 pt-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Suggested Architecture Stack
        </h3>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {estimate.recommendedStack.map((tech) => (
            <span
              key={tech}
              className="rounded border border-slate-700/80 bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Mini sprint roadmap */}
      <div className="mt-5 border-t border-slate-800/80 pt-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Delivery Roadmap
        </h3>
        <ol className="mt-2.5 space-y-2">
          {estimate.roadmap.map((phase) => (
            <li key={phase.phase} className="flex items-start gap-2.5 text-xs">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-slate-200">{phase.title}</span>
                  <span className="font-mono text-[10px] text-slate-400">{phase.weeks}</span>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-6 space-y-2.5">
        <button
          type="button"
          onClick={onProceedToBrief}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-4 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.25)] transition hover:from-cyan-300 hover:to-sky-300"
        >
          <span>Generate Blueprint &amp; Submit</span>
          <ArrowRight className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={handleDownloadDraft}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Download Draft Brief (.md)</span>
        </button>
      </div>
    </aside>
  );
}

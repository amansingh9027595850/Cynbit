import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarClock,
  Check,
  Copy,
  Download,
  Sparkles,
  Users,
} from 'lucide-react';
import { useState } from 'react';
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
  const [activePhaseIdx, setActivePhaseIdx] = useState(0);
  const [copied, setCopied] = useState(false);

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

  // Budget allocation breakdown bars
  const baseTotal = estimate.lineItems
    .filter((i) => i.kind === 'base')
    .reduce((s, i) => s + i.costUSD, 0);
  const moduleTotal = estimate.lineItems
    .filter((i) => i.kind === 'module')
    .reduce((s, i) => s + i.costUSD, 0);
  const adjTotal = estimate.lineItems
    .filter((i) => i.kind === 'tier-adjustment' || i.kind === 'pace-adjustment')
    .reduce((s, i) => s + i.costUSD, 0);
  const grand = Math.max(1, baseTotal + moduleTotal + adjTotal);

  const handleCopySummary = async () => {
    const summary = [
      `Cynbit Scope Estimate — ${estimate.pillar.name}`,
      `Tier: ${estimate.tier.name} | Cadence: ${estimate.pace.name}`,
      `Range (${currency}): ${formatRange(estimate, currency)}`,
      `Timeline: ${estimate.estimatedWeeks} weeks (${estimate.recommendedTeamSize} engineers)`,
      `Modules: ${estimate.selectedModules.map((m) => m.label).join(', ') || 'Base only'}`,
    ].join('\n');
    await navigator.clipboard?.writeText(summary).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadDraft = () => {
    const markdown = buildBlueprintMarkdown(estimate, currency);
    downloadTextFile(`cynbit-blueprint-${estimate.pillar.id}.md`, markdown);
  };

  const activePhase = estimate.roadmap[activePhaseIdx] ?? estimate.roadmap[0];

  return (
    <aside className="overflow-hidden rounded-[24px] bg-[#0B555B] text-white shadow-[0_20px_48px_rgba(11,85,91,0.18)] lg:sticky lg:top-[84px]">
      {/* Header strip */}
      <div className="flex items-center justify-between gap-2 border-b border-white/12 px-6 py-4">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#A8DDE2]">
          Live Estimate Brief
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white">
          <span
            className="animate-status-dot h-1.5 w-1.5 rounded-full bg-[#7AC7CF]"
            aria-hidden="true"
          />
          {estimate.confidenceLabel} confidence
        </span>
      </div>

      <div className="p-6">
        {/* Animated Price */}
        <motion.div
          key={`${currency}-${estimate.minCostUSD}-${estimate.maxCostUSD}`}
          initial={{ opacity: 0.4, y: 4 }}
          animate={{ opacity: loading ? 0.55 : 1, y: 0 }}
          transition={{ duration: 0.22 }}
        >
          <p className="text-[12px] text-white/75">Indicative investment range ({currency})</p>
          <div className="mt-1 font-display text-[26px] font-extrabold leading-tight tracking-[-0.02em] text-white tabular-nums sm:text-[28px]">
            {formatRange(estimate, currency)}
          </div>
          <p className="mt-1 font-mono text-[12px] text-white/75 tabular-nums">
            Target midpoint:{' '}
            <span className="font-bold text-[#F6D39A]">
              {formatMoney(
                currency === 'INR' ? estimate.targetCostINR : estimate.targetCostUSD,
                currency,
              )}
            </span>
          </p>
        </motion.div>

        {/* Visual Budget Allocation Bar */}
        <div className="mt-4">
          <div className="flex h-2 w-full overflow-hidden rounded-full bg-white/12">
            <motion.div
              animate={{ width: `${(baseTotal / grand) * 100}%` }}
              transition={{ duration: 0.35 }}
              className="bg-[#7AC7CF]"
              title="Base Architecture"
            />
            <motion.div
              animate={{ width: `${(moduleTotal / grand) * 100}%` }}
              transition={{ duration: 0.35 }}
              className="bg-white"
              title="Selected Modules"
            />
            <motion.div
              animate={{ width: `${(adjTotal / grand) * 100}%` }}
              transition={{ duration: 0.35 }}
              className="bg-[#F6D39A]"
              title="Scale & Cadence"
            />
          </div>
          <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-white/65">
            <span>● Base</span>
            <span>○ Modules</span>
            <span className="text-[#F6D39A]">● Scale/Pace</span>
          </div>
        </div>

        {/* Timeline & Pod */}
        <div className="mt-4 grid grid-cols-2 gap-3">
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
          <ul className="mt-2 max-h-40 divide-y divide-white/10 overflow-y-auto pr-1 text-[13px]">
            {estimate.lineItems.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-3 py-1.5 text-white/90">
                <span className="truncate">{item.label}</span>
                <span className="shrink-0 font-mono text-[12px] font-semibold text-white tabular-nums">
                  {formatMoney(item.costUSD * rate, currency)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Cynbit ecosystem synergy */}
        <div className="mt-4 rounded-[16px] border border-[#F6D39A]/25 bg-[#F6D39A]/12 p-3.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#F6D39A]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Ecosystem Synergy</span>
          </div>
          <div className="mt-1 space-y-1">
            {estimate.synergies.map((syn) => (
              <p key={syn.product} className="text-[12px] leading-[1.45] text-white/90">
                <span className="font-bold text-white">{syn.product}:</span> {syn.benefit}
              </p>
            ))}
          </div>
        </div>

        {/* Interactive Sprint Phase Tabs */}
        <div className="mt-5 border-t border-white/12 pt-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-white/60">
            Interactive Sprint Roadmap
          </p>
          <div className="mt-2 grid grid-cols-4 gap-1.5">
            {estimate.roadmap.map((phase, idx) => {
              const active = idx === activePhaseIdx;
              return (
                <button
                  key={phase.phase}
                  type="button"
                  onClick={() => setActivePhaseIdx(idx)}
                  className={`rounded-lg px-2 py-1.5 font-mono text-[11px] font-bold transition-all ${
                    active ? 'bg-white text-[#0B555B]' : 'bg-white/10 text-white/80 hover:bg-white/20'
                  }`}
                >
                  {phase.phase.replace('Phase ', 'P')}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {activePhase && (
              <motion.div
                key={activePhase.phase}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="mt-2.5 rounded-[14px] border border-white/12 bg-white/8 p-3 text-[12px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-white">{activePhase.title}</span>
                  <span className="font-mono text-[10px] text-[#7AC7CF]">{activePhase.weeks}</span>
                </div>
                <ul className="mt-1.5 space-y-1 text-white/80">
                  {activePhase.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-1.5 text-[11px]">
                      <Check className="h-3 w-3 shrink-0 text-[#7AC7CF]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Actions */}
        <div className="mt-5 space-y-2">
          <button
            type="button"
            onClick={onProceedToBrief}
            className="bento-lift flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-[13px] font-bold uppercase tracking-[0.06em] text-[#0B555B] hover:bg-[#F6D39A] hover:text-[#14191A]"
          >
            <span>Generate Blueprint &amp; Submit</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleDownloadDraft}
              className="flex items-center justify-center gap-1.5 rounded-full border border-white/25 px-3 py-2 text-[11px] font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/10"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export .md</span>
            </button>

            <button
              type="button"
              onClick={handleCopySummary}
              className="flex items-center justify-center gap-1.5 rounded-full border border-white/25 px-3 py-2 text-[11px] font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/10"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#7AC7CF]" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Spec'}</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}

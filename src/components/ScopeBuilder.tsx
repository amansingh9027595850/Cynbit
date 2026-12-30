import { AnimatePresence, motion } from 'framer-motion';
import {
  Bot,
  Check,
  Cloud,
  Code2,
  Gauge,
  RotateCcw,
  Search,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { formatMoney } from '../lib/format';
import type {
  CatalogResponse,
  ComplexityTierId,
  CurrencyCode,
  DeliveryPaceId,
  ScopeInput,
  ServicePillarId,
} from '../types';

interface ScopeBuilderProps {
  catalog: CatalogResponse;
  scope: ScopeInput;
  currency: CurrencyCode;
  onSelectPillar: (pillarId: ServicePillarId) => void;
  onToggleModule: (moduleId: string) => void;
  onSelectTier: (tierId: ComplexityTierId) => void;
  onSelectPace: (paceId: DeliveryPaceId) => void;
  onApplyPreset: (preset: ScopeInput) => void;
}

const PILLAR_ICONS: Record<ServicePillarId, typeof Bot> = {
  'ai-agents': Bot,
  'full-stack': Code2,
  'cloud-realtime': Cloud,
  'growth-seo': Gauge,
};

const PRESETS: Array<{ label: string; tag: string; scope: ScopeInput }> = [
  {
    label: 'Startup MVP',
    tag: 'Fast launch',
    scope: {
      pillarId: 'full-stack',
      moduleIds: ['auth-rbac', 'admin-analytics', 'design-system'],
      tierId: 'mvp',
      paceId: 'standard',
    },
  },
  {
    label: 'AI Support Agent',
    tag: 'Most popular',
    scope: {
      pillarId: 'ai-agents',
      moduleIds: ['llm-rag', 'multi-agent', 'crm-integrations', 'admin-analytics'],
      tierId: 'growth',
      paceId: 'accelerated',
    },
  },
  {
    label: 'PropTech Portal',
    tag: 'TenantEase fit',
    scope: {
      pillarId: 'full-stack',
      moduleIds: ['property-ops', 'payments-billing', 'auth-rbac', 'admin-analytics'],
      tierId: 'growth',
      paceId: 'standard',
    },
  },
  {
    label: 'Enterprise Cloud',
    tag: 'High availability',
    scope: {
      pillarId: 'cloud-realtime',
      moduleIds: ['realtime-collab', 'auth-rbac', 'cicd-observability'],
      tierId: 'enterprise',
      paceId: 'standard',
    },
  },
];

const CATEGORIES = ['ALL', 'Core', 'Intelligence', 'Scale', 'Experience'] as const;

export function ScopeBuilder({
  catalog,
  scope,
  currency,
  onSelectPillar,
  onToggleModule,
  onSelectTier,
  onSelectPace,
  onApplyPreset,
}: ScopeBuilderProps) {
  const rate = currency === 'INR' ? catalog.exchangeRate : 1;
  const [moduleQuery, setModuleQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<(typeof CATEGORIES)[number]>('ALL');
  const [activePresetLabel, setActivePresetLabel] = useState<string | null>(null);

  const recommendedIds = useMemo(
    () =>
      new Set(catalog.modules.filter((m) => m.pillars.includes(scope.pillarId)).map((m) => m.id)),
    [catalog.modules, scope.pillarId],
  );

  const filteredModules = useMemo(() => {
    const q = moduleQuery.trim().toLowerCase();
    return catalog.modules.filter((m) => {
      if (categoryFilter !== 'ALL' && m.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        m.label.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q)
      );
    });
  }, [catalog.modules, categoryFilter, moduleQuery]);

  const handlePresetClick = (preset: (typeof PRESETS)[number]) => {
    setActivePresetLabel(preset.label);
    onApplyPreset(preset.scope);
  };

  const handleClearModules = () => {
    setActivePresetLabel(null);
    onApplyPreset({ ...scope, moduleIds: [] });
  };

  const handleSelectRecommended = () => {
    setActivePresetLabel(null);
    const merged = Array.from(new Set([...scope.moduleIds, ...Array.from(recommendedIds)]));
    onApplyPreset({ ...scope, moduleIds: merged });
  };

  return (
    <div className="space-y-6">
      {/* Quick-Start Presets Strip */}
      <div className="rounded-[24px] border border-[#E6EBEB] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#0B555B]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Quick-Start Blueprints</span>
          </div>
          <span className="text-[12px] text-[#5C6669]">1-click presets you can customize below</span>
        </div>

        <div className="mt-4 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
          {PRESETS.map((preset) => {
            const active = activePresetLabel === preset.label;
            return (
              <motion.button
                key={preset.label}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => handlePresetClick(preset)}
                className={`bento-lift rounded-[16px] border px-4 py-3 text-left ${
                  active
                    ? 'border-[#0B555B] bg-[#0B555B] text-white'
                    : 'border-[#E6EBEB] bg-[#F7F9F9] text-[#14191A] hover:border-[#0B555B]/45 hover:bg-white'
                }`}
              >
                <div className="text-[13px] font-bold">{preset.label}</div>
                <div
                  className={`mt-0.5 font-mono text-[10px] uppercase tracking-wider ${
                    active ? 'text-[#A8DDE2]' : 'text-[#7A8487]'
                  }`}
                >
                  {preset.tag}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Step Indicator */}
      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5C6669]">
        {[
          { id: 'step-01', label: '01 Track', done: true },
          { id: 'step-02', label: `02 Modules (${scope.moduleIds.length})`, done: scope.moduleIds.length > 0 },
          { id: 'step-03', label: '03 Scale & Cadence', done: true },
        ].map((step) => (
          <a
            key={step.id}
            href={`#${step.id}`}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 transition-colors ${
              step.done
                ? 'border-[#0B555B]/25 bg-[#E8F1F1] text-[#0B555B]'
                : 'border-[#DCE3E3] bg-white text-[#5C6669]'
            }`}
          >
            {step.done && <Check className="h-3 w-3" />}
            <span>{step.label}</span>
          </a>
        ))}
      </div>

      {/* Step 01: Architecture Track */}
      <section
        id="step-01"
        aria-labelledby="step-pillar-heading"
        className="scroll-mt-24 rounded-[24px] border border-[#E6EBEB] bg-white p-6 sm:p-7"
      >
        <div className="flex items-end justify-between gap-2 border-b border-[#EEF1F1] pb-4">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0B555B]">
              01 · Architecture Track
            </p>
            <h2
              id="step-pillar-heading"
              className="mt-1 font-display text-[20px] font-bold tracking-[-0.015em] text-[#14191A]"
            >
              What are you building with Cynbit?
            </h2>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {catalog.pillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id];
            const active = scope.pillarId === pillar.id;
            return (
              <motion.button
                key={pillar.id}
                whileTap={{ scale: 0.985 }}
                type="button"
                onClick={() => {
                  setActivePresetLabel(null);
                  onSelectPillar(pillar.id);
                }}
                aria-pressed={active}
                className={`bento-lift flex flex-col justify-between rounded-[18px] border p-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B555B] ${
                  active
                    ? 'border-[#0B555B] bg-[#E8F1F1]/75 shadow-[0_8px_24px_rgba(11,85,91,0.1)]'
                    : 'border-[#E6EBEB] bg-[#F7F9F9] hover:border-[#0B555B]/35 hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                        active
                          ? 'bg-[#0B555B] text-white'
                          : 'border border-[#E1E6E6] bg-white text-[#0B555B]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[12px] font-semibold text-[#5C6669] tabular-nums">
                      from {formatMoney(pillar.baseCostUSD * rate, currency)}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-[16px] font-bold leading-snug text-[#14191A]">
                    {pillar.name}
                  </h3>
                  <p className="mt-1 text-[13px] leading-[1.5] text-[#5C6669]">{pillar.tagline}</p>
                </div>

                <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-[#DCE3E3]/80 pt-3">
                  {pillar.coreStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                        active ? 'bg-white text-[#0B555B]' : 'bg-white text-[#5C6669]'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Step 02: Functional Modules with Search, Category Filter & Quick Actions */}
      <section
        id="step-02"
        aria-labelledby="step-modules-heading"
        className="scroll-mt-24 rounded-[24px] border border-[#E6EBEB] bg-white p-6 sm:p-7"
      >
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#EEF1F1] pb-4">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0B555B]">
              02 · Functional Modules
            </p>
            <h2
              id="step-modules-heading"
              className="mt-1 font-display text-[20px] font-bold tracking-[-0.015em] text-[#14191A]"
            >
              Toggle capabilities for your scope
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSelectRecommended}
              className="rounded-full bg-[#E8F1F1] px-3 py-1 font-mono text-[11px] font-semibold text-[#0B555B] hover:bg-[#0B555B] hover:text-white transition-colors"
            >
              + Recommended
            </button>
            <button
              type="button"
              onClick={handleClearModules}
              className="inline-flex items-center gap-1 rounded-full border border-[#DCE3E3] bg-white px-3 py-1 font-mono text-[11px] font-semibold text-[#5C6669] hover:border-[#14191A] hover:text-[#14191A] transition-colors"
            >
              <RotateCcw className="h-3 w-3" />
              Clear
            </button>
            <span className="rounded-full bg-[#14191A] px-3 py-1 font-mono text-[11px] font-bold text-white tabular-nums">
              {scope.moduleIds.length} active
            </span>
          </div>
        </div>

        {/* Interactive Search & Category Filter */}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A9497]" />
            <input
              type="search"
              value={moduleQuery}
              onChange={(e) => setModuleQuery(e.target.value)}
              placeholder="Search modules (e.g. RAG, auth, Stripe, SEO)..."
              className="w-full rounded-full border border-[#DCE3E3] bg-[#F7F9F9] py-2 pl-10 pr-4 text-[13px] text-[#14191A] placeholder:text-[#8A9497] focus:border-[#0B555B] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter modules by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-all ${
                  categoryFilter === cat
                    ? 'border-[#0B555B] bg-[#0B555B] text-white'
                    : 'border-[#DCE3E3] bg-white text-[#5C6669] hover:border-[#0B555B]/40'
                }`}
              >
                {cat === 'ALL' ? 'All' : cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-4 grid gap-3 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredModules.map((mod) => {
              const selected = scope.moduleIds.includes(mod.id);
              const isRec = recommendedIds.has(mod.id);
              return (
                <motion.button
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  whileTap={{ scale: 0.985 }}
                  key={mod.id}
                  type="button"
                  onClick={() => {
                    setActivePresetLabel(null);
                    onToggleModule(mod.id);
                  }}
                  aria-pressed={selected}
                  className={`flex h-full flex-col justify-between rounded-[16px] border p-4 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B555B] ${
                    selected
                      ? 'border-[#0B555B] bg-[#E8F1F1]/75'
                      : 'border-[#E6EBEB] bg-[#F7F9F9] hover:border-[#0B555B]/35 hover:bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2.5">
                      <div>
                        <span className="text-[14px] font-bold leading-snug text-[#14191A]">
                          {mod.label}
                        </span>
                        {isRec && (
                          <span className="ml-2 inline-block rounded-full bg-[#F6ECD4] px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#8F6309]">
                            Fit
                          </span>
                        )}
                      </div>
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          selected
                            ? 'border-[#0B555B] bg-[#0B555B] text-white'
                            : 'border-[#A6B0B2] bg-white'
                        }`}
                      >
                        {selected && <Check className="h-3 w-3 stroke-[2.5]" />}
                      </span>
                    </div>
                    <p className="mt-1 text-[12px] leading-[1.45] text-[#5C6669]">
                      {mod.description}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-[#DCE3E3]/80 pt-2.5 font-mono text-[11px]">
                    <span className="uppercase tracking-wider text-[#7A8487]">{mod.category}</span>
                    <span
                      className={`font-bold tabular-nums ${
                        selected ? 'text-[#0B555B]' : 'text-[#14191A]'
                      }`}
                    >
                      +{formatMoney(mod.costUSD * rate, currency)} · {mod.effortWeeks}w
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredModules.length === 0 && (
          <p className="mt-6 text-center text-[13px] text-[#5C6669]">
            No modules match &ldquo;{moduleQuery}&rdquo;. Try clearing your search.
          </p>
        )}
      </section>

      {/* Step 03: Scale & Cadence */}
      <section
        id="step-03"
        aria-labelledby="step-tier-heading"
        className="scroll-mt-24 rounded-[24px] border border-[#E6EBEB] bg-white p-6 sm:p-7"
      >
        <div className="border-b border-[#EEF1F1] pb-4">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0B555B]">
            03 · Scale &amp; Cadence
          </p>
          <h2
            id="step-tier-heading"
            className="mt-1 font-display text-[20px] font-bold tracking-[-0.015em] text-[#14191A]"
          >
            Match engineering rigor to your milestone
          </h2>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {catalog.tiers.map((tier) => {
            const active = scope.tierId === tier.id;
            return (
              <motion.button
                key={tier.id}
                whileTap={{ scale: 0.985 }}
                type="button"
                onClick={() => {
                  setActivePresetLabel(null);
                  onSelectTier(tier.id);
                }}
                aria-pressed={active}
                className={`bento-lift flex flex-col justify-between rounded-[18px] border p-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B555B] ${
                  active
                    ? 'border-[#0B555B] bg-[#E8F1F1]/75'
                    : 'border-[#E6EBEB] bg-[#F7F9F9] hover:border-[#0B555B]/35 hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-[15px] font-bold text-[#14191A]">
                      {tier.name}
                    </span>
                    <span
                      className={`font-mono text-[11px] font-bold tabular-nums ${
                        active ? 'text-[#0B555B]' : 'text-[#7A8487]'
                      }`}
                    >
                      {tier.multiplier.toFixed(tier.multiplier % 1 === 0 ? 1 : 2)}x
                    </span>
                  </div>
                  <p className="mt-1 text-[12px] text-[#5C6669]">{tier.subtitle}</p>
                </div>

                <ul className="mt-3.5 space-y-1.5 border-t border-[#DCE3E3]/80 pt-3">
                  {tier.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-1.5 text-[12px] text-[#14191A]"
                    >
                      <Check
                        className={`h-3.5 w-3.5 shrink-0 ${
                          active ? 'text-[#0B555B]' : 'text-[#8A9497]'
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {catalog.paces.map((pace) => {
            const active = scope.paceId === pace.id;
            return (
              <motion.button
                key={pace.id}
                whileTap={{ scale: 0.985 }}
                type="button"
                onClick={() => {
                  setActivePresetLabel(null);
                  onSelectPace(pace.id);
                }}
                aria-pressed={active}
                className={`bento-lift flex items-center justify-between gap-3 rounded-[16px] border px-4 py-3.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B555B] ${
                  active
                    ? 'border-[#0B555B] bg-[#E8F1F1]/75'
                    : 'border-[#E6EBEB] bg-[#F7F9F9] hover:border-[#0B555B]/35 hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center gap-1.5 text-[14px] font-bold text-[#14191A]">
                    {pace.id === 'accelerated' && <Zap className="h-3.5 w-3.5 text-[#8F6309]" />}
                    <span>{pace.name}</span>
                  </div>
                  <p className="mt-0.5 text-[12px] text-[#5C6669]">{pace.subtitle}</p>
                </div>
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    active ? 'border-[#0B555B] bg-[#0B555B] text-white' : 'border-[#A6B0B2] bg-white'
                  }`}
                >
                  {active && <Check className="h-3 w-3" />}
                </span>
              </motion.button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

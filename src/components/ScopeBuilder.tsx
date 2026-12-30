import { Bot, Check, Cloud, Code2, Gauge, Layers, Zap } from 'lucide-react';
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
}

const PILLAR_ICONS: Record<ServicePillarId, typeof Bot> = {
  'ai-agents': Bot,
  'full-stack': Code2,
  'cloud-realtime': Cloud,
  'growth-seo': Gauge,
};

export function ScopeBuilder({
  catalog,
  scope,
  currency,
  onSelectPillar,
  onToggleModule,
  onSelectTier,
  onSelectPace,
}: ScopeBuilderProps) {
  const rate = currency === 'INR' ? catalog.exchangeRate : 1;

  const recommendedModules = catalog.modules.filter((m) => m.pillars.includes(scope.pillarId));
  const otherModules = catalog.modules.filter((m) => !m.pillars.includes(scope.pillarId));

  return (
    <div className="space-y-8">
      {/* Step 1: Service Pillar */}
      <section aria-labelledby="step-pillar-heading" className="glass-panel rounded-2xl p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-cyan-300">
              Step 01 · Architecture Track
            </span>
            <h2 id="step-pillar-heading" className="mt-1 text-lg font-semibold text-white">
              What are you building with Cynbit?
            </h2>
          </div>
          <Layers className="hidden h-5 w-5 text-slate-500 sm:block" />
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {catalog.pillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id];
            const active = scope.pillarId === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => onSelectPillar(pillar.id)}
                className={`group rounded-xl border p-4 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  active
                    ? 'border-cyan-400/70 bg-cyan-500/10 shadow-[0_0_24px_rgba(34,211,238,0.1)]'
                    : 'border-slate-800 bg-slate-900/50 hover:border-slate-700 hover:bg-slate-900/80'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`rounded-lg p-2 ${
                      active ? 'bg-cyan-400/20 text-cyan-200' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-mono text-xs text-slate-400">
                    from {formatMoney(pillar.baseCostUSD * rate, currency)}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-sm font-semibold text-white">{pillar.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{pillar.tagline}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {pillar.coreStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-slate-700/80 bg-slate-950/60 px-1.5 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Step 2: Feature Modules */}
      <section aria-labelledby="step-modules-heading" className="glass-panel rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-cyan-300">
              Step 02 · Functional Modules
            </span>
            <h2 id="step-modules-heading" className="mt-1 text-lg font-semibold text-white">
              Select the capabilities your product needs
            </h2>
          </div>
          <span className="rounded-full border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-300">
            {scope.moduleIds.length} selected
          </span>
        </div>

        <p className="mt-4 text-[11px] font-medium uppercase tracking-wider text-slate-400">
          Recommended for this track
        </p>
        <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
          {recommendedModules.map((mod) => {
            const selected = scope.moduleIds.includes(mod.id);
            return (
              <ModuleToggleCard
                key={mod.id}
                label={mod.label}
                description={mod.description}
                category={mod.category}
                costLabel={`+${formatMoney(mod.costUSD * rate, currency)}`}
                effortWeeks={mod.effortWeeks}
                selected={selected}
                onClick={() => onToggleModule(mod.id)}
              />
            );
          })}
        </div>

        {otherModules.length > 0 && (
          <>
            <p className="mt-6 text-[11px] font-medium uppercase tracking-wider text-slate-500">
              Additional cross-track modules
            </p>
            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
              {otherModules.map((mod) => {
                const selected = scope.moduleIds.includes(mod.id);
                return (
                  <ModuleToggleCard
                    key={mod.id}
                    label={mod.label}
                    description={mod.description}
                    category={mod.category}
                    costLabel={`+${formatMoney(mod.costUSD * rate, currency)}`}
                    effortWeeks={mod.effortWeeks}
                    selected={selected}
                    onClick={() => onToggleModule(mod.id)}
                  />
                );
              })}
            </div>
          </>
        )}
      </section>

      {/* Step 3: Complexity Tier & Delivery Pace */}
      <section aria-labelledby="step-tier-heading" className="glass-panel rounded-2xl p-5 sm:p-6">
        <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-cyan-300">
          Step 03 · Scale &amp; Cadence
        </span>
        <h2 id="step-tier-heading" className="mt-1 text-lg font-semibold text-white">
          Match engineering rigor to your milestone
        </h2>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {catalog.tiers.map((tier) => {
            const active = scope.tierId === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => onSelectTier(tier.id)}
                className={`rounded-xl border p-4 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  active
                    ? 'border-violet-400/70 bg-violet-500/10'
                    : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-semibold text-white">{tier.name}</span>
                  <span className="font-mono text-[11px] text-slate-400">{tier.multiplier}x</span>
                </div>
                <p className="mt-1 text-xs text-slate-400">{tier.subtitle}</p>
                <ul className="mt-3 space-y-1.5">
                  {tier.includes.map((item) => (
                    <li key={item} className="flex items-center gap-1.5 text-[11px] text-slate-300">
                      <Check className="h-3 w-3 shrink-0 text-violet-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {catalog.paces.map((pace) => {
            const active = scope.paceId === pace.id;
            return (
              <button
                key={pace.id}
                type="button"
                onClick={() => onSelectPace(pace.id)}
                className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  active
                    ? 'border-cyan-400/60 bg-cyan-500/10'
                    : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-white">
                    {pace.id === 'accelerated' && <Zap className="h-3.5 w-3.5 text-amber-300" />}
                    <span>{pace.name}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-400">{pace.subtitle}</p>
                </div>
                <div
                  className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                    active ? 'border-cyan-300 bg-cyan-400 text-slate-950' : 'border-slate-600'
                  }`}
                >
                  {active && <Check className="h-3 w-3" />}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

interface ModuleToggleCardProps {
  label: string;
  description: string;
  category: string;
  costLabel: string;
  effortWeeks: number;
  selected: boolean;
  onClick: () => void;
}

function ModuleToggleCard({
  label,
  description,
  category,
  costLabel,
  effortWeeks,
  selected,
  onClick,
}: ModuleToggleCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`flex h-full flex-col justify-between rounded-xl border p-3.5 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
        selected
          ? 'border-cyan-400/70 bg-cyan-500/10'
          : 'border-slate-800/90 bg-slate-900/45 hover:border-slate-700'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <span className="text-sm font-medium text-white">{label}</span>
          <span
            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
              selected
                ? 'border-cyan-300 bg-cyan-400 text-slate-950'
                : 'border-slate-700 bg-slate-950/60'
            }`}
          >
            {selected && <Check className="h-3.5 w-3.5" />}
          </span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-slate-400">{description}</p>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-slate-800/80 pt-2 font-mono text-[11px]">
        <span className="text-slate-400">{category}</span>
        <span className="text-cyan-300">
          {costLabel} · {effortWeeks}w
        </span>
      </div>
    </button>
  );
}

import { Bot, Check, Cloud, Code2, Gauge, Zap } from 'lucide-react';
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
      {/* Step 01: Architecture Track */}
      <section aria-labelledby="step-pillar-heading" className="spec-card p-5 sm:p-6">
        <div className="border-b border-[#ECE9E3] pb-4">
          <p className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#00288E]">
            01 · Architecture Track
          </p>
          <h2
            id="step-pillar-heading"
            className="mt-1 font-display text-[20px] font-semibold tracking-[-0.015em] text-[#1C1917]"
          >
            Select the primary system track
          </h2>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {catalog.pillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id];
            const active = scope.pillarId === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => onSelectPillar(pillar.id)}
                aria-pressed={active}
                className={`mech-transition flex flex-col justify-between rounded-[6px] border p-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00288E] ${
                  active
                    ? 'border-[#00288E] border-b-2 bg-[#EFF4FF]'
                    : 'border-[#D6D3CD] bg-[#FFFFFF] hover:border-[#78716C] hover:bg-[#F9F8F6]'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-[4px] border ${
                        active
                          ? 'border-[#00288E]/30 bg-white text-[#00288E]'
                          : 'border-[#D6D3CD] bg-[#F3F1ED] text-[#57534E]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[12px] font-medium text-[#57534E] tabular-nums">
                      from {formatMoney(pillar.baseCostUSD * rate, currency)}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-[16px] font-semibold leading-snug text-[#1C1917]">
                    {pillar.name}
                  </h3>
                  <p className="mt-1 text-[13px] leading-[1.45] text-[#57534E]">
                    {pillar.tagline}
                  </p>
                </div>

                <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-[#D6D3CD]/70 pt-3">
                  {pillar.coreStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-[4px] border px-1.5 py-0.5 font-mono text-[11px] ${
                        active
                          ? 'border-[#00288E]/20 bg-white text-[#002584]'
                          : 'border-[#D6D3CD] bg-[#F3F1ED] text-[#57534E]'
                      }`}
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

      {/* Step 02: Functional Modules */}
      <section aria-labelledby="step-modules-heading" className="spec-card p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#ECE9E3] pb-4">
          <div>
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#00288E]">
              02 · Functional Modules
            </p>
            <h2
              id="step-modules-heading"
              className="mt-1 font-display text-[20px] font-semibold tracking-[-0.015em] text-[#1C1917]"
            >
              Toggle capabilities for your scope
            </h2>
          </div>
          <span className="rounded-[4px] border border-[#D6D3CD] bg-[#F3F1ED] px-2.5 py-1 font-mono text-[12px] font-medium text-[#1C1917] tabular-nums">
            {scope.moduleIds.length} selected
          </span>
        </div>

        <p className="mt-4 font-mono text-[12px] font-medium uppercase tracking-[0.04em] text-[#57534E]">
          Recommended for this track
        </p>
        <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
          {recommendedModules.map((mod) => (
            <ModuleToggleCard
              key={mod.id}
              label={mod.label}
              description={mod.description}
              category={mod.category}
              costLabel={`+${formatMoney(mod.costUSD * rate, currency)}`}
              effortWeeks={mod.effortWeeks}
              selected={scope.moduleIds.includes(mod.id)}
              onClick={() => onToggleModule(mod.id)}
            />
          ))}
        </div>

        {otherModules.length > 0 && (
          <>
            <p className="mt-6 font-mono text-[12px] font-medium uppercase tracking-[0.04em] text-[#78716C]">
              Additional cross-track modules
            </p>
            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
              {otherModules.map((mod) => (
                <ModuleToggleCard
                  key={mod.id}
                  label={mod.label}
                  description={mod.description}
                  category={mod.category}
                  costLabel={`+${formatMoney(mod.costUSD * rate, currency)}`}
                  effortWeeks={mod.effortWeeks}
                  selected={scope.moduleIds.includes(mod.id)}
                  onClick={() => onToggleModule(mod.id)}
                />
              ))}
            </div>
          </>
        )}
      </section>

      {/* Step 03: Scale & Cadence */}
      <section aria-labelledby="step-tier-heading" className="spec-card p-5 sm:p-6">
        <div className="border-b border-[#ECE9E3] pb-4">
          <p className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#00288E]">
            03 · Scale &amp; Cadence
          </p>
          <h2
            id="step-tier-heading"
            className="mt-1 font-display text-[20px] font-semibold tracking-[-0.015em] text-[#1C1917]"
          >
            Match engineering rigor to your milestone
          </h2>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {catalog.tiers.map((tier) => {
            const active = scope.tierId === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => onSelectTier(tier.id)}
                aria-pressed={active}
                className={`mech-transition flex flex-col justify-between rounded-[6px] border p-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00288E] ${
                  active
                    ? 'border-[#00288E] border-b-2 bg-[#EFF4FF]'
                    : 'border-[#D6D3CD] bg-[#FFFFFF] hover:border-[#78716C]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-[15px] font-semibold text-[#1C1917]">
                      {tier.name}
                    </span>
                    <span
                      className={`font-mono text-[12px] font-semibold tabular-nums ${
                        active ? 'text-[#00288E]' : 'text-[#57534E]'
                      }`}
                    >
                      {tier.multiplier.toFixed(tier.multiplier % 1 === 0 ? 1 : 2)}x
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] text-[#57534E]">{tier.subtitle}</p>
                </div>

                <ul className="mt-3.5 space-y-1.5 border-t border-[#D6D3CD]/70 pt-3">
                  {tier.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-1.5 text-[12px] text-[#1C1917]"
                    >
                      <Check
                        className={`h-3.5 w-3.5 shrink-0 ${
                          active ? 'text-[#00288E]' : 'text-[#78716C]'
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {catalog.paces.map((pace) => {
            const active = scope.paceId === pace.id;
            return (
              <button
                key={pace.id}
                type="button"
                onClick={() => onSelectPace(pace.id)}
                aria-pressed={active}
                className={`mech-transition flex items-center justify-between gap-3 rounded-[6px] border px-4 py-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00288E] ${
                  active
                    ? 'border-[#00288E] bg-[#EFF4FF]'
                    : 'border-[#D6D3CD] bg-[#F9F8F6] hover:border-[#78716C]'
                }`}
              >
                <div>
                  <div className="flex items-center gap-1.5 text-[14px] font-semibold text-[#1C1917]">
                    {pace.id === 'accelerated' && (
                      <Zap className="h-3.5 w-3.5 text-[#AC3400]" />
                    )}
                    <span>{pace.name}</span>
                  </div>
                  <p className="mt-0.5 text-[12px] text-[#57534E]">{pace.subtitle}</p>
                </div>
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                    active
                      ? 'border-[#00288E] bg-[#00288E] text-white'
                      : 'border-[#78716C] bg-white'
                  }`}
                >
                  {active && <Check className="h-3 w-3" />}
                </span>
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
      className={`mech-transition flex h-full flex-col justify-between rounded-[6px] border p-3.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00288E] ${
        selected
          ? 'border-[#00288E] bg-[#EFF4FF]'
          : 'border-[#D6D3CD] bg-[#FFFFFF] hover:border-[#78716C] hover:bg-[#F9F8F6]'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-2.5">
          <span className="text-[14px] font-medium leading-snug text-[#1C1917]">{label}</span>
          <span
            className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-[4px] border ${
              selected
                ? 'border-[#00288E] bg-[#00288E] text-white'
                : 'border-[#78716C] bg-white'
            }`}
          >
            {selected && <Check className="h-3 w-3 stroke-[2.5]" />}
          </span>
        </div>
        <p className="mt-1 text-[13px] leading-[1.4] text-[#57534E]">{description}</p>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#D6D3CD]/70 pt-2 font-mono text-[12px]">
        <span className="text-[#57534E]">{category}</span>
        <span className={`font-medium tabular-nums ${selected ? 'text-[#00288E]' : 'text-[#1C1917]'}`}>
          {costLabel} · {effortWeeks}w
        </span>
      </div>
    </button>
  );
}

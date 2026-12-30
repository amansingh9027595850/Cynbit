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
    <div className="space-y-6">
      {/* Step 01: Architecture Track */}
      <section
        aria-labelledby="step-pillar-heading"
        className="rounded-[24px] border border-[#E6EBEB] bg-white p-6 sm:p-7"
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
              <button
                key={pillar.id}
                type="button"
                onClick={() => onSelectPillar(pillar.id)}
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
                        active ? 'bg-[#0B555B] text-white' : 'bg-white text-[#0B555B] border border-[#E1E6E6]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[12px] font-medium text-[#5C6669] tabular-nums">
                      from {formatMoney(pillar.baseCostUSD * rate, currency)}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-[15px] font-bold leading-snug text-[#14191A]">
                    {pillar.name}
                  </h3>
                  <p className="mt-1 text-[13px] leading-[1.5] text-[#5C6669]">{pillar.tagline}</p>
                </div>

                <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-[#DCE3E3]/80 pt-3">
                  {pillar.coreStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                        active ? 'bg-white text-[#0B555B]' : 'bg-white text-[#5C6669]'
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
      <section
        aria-labelledby="step-modules-heading"
        className="rounded-[24px] border border-[#E6EBEB] bg-white p-6 sm:p-7"
      >
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#EEF1F1] pb-4">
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
          <span className="rounded-full bg-[#E8F1F1] px-3 py-1 font-mono text-[12px] font-semibold text-[#0B555B] tabular-nums">
            {scope.moduleIds.length} selected
          </span>
        </div>

        <p className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5C6669]">
          Recommended for this track
        </p>
        <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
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
            <p className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A9497]">
              Additional cross-track modules
            </p>
            <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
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
      <section
        aria-labelledby="step-tier-heading"
        className="rounded-[24px] border border-[#E6EBEB] bg-white p-6 sm:p-7"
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
              <button
                key={tier.id}
                type="button"
                onClick={() => onSelectTier(tier.id)}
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
                      className={`font-mono text-[11px] font-semibold tabular-nums ${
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
      className={`bento-lift flex h-full flex-col justify-between rounded-[16px] border p-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B555B] ${
        selected
          ? 'border-[#0B555B] bg-[#E8F1F1]/75'
          : 'border-[#E6EBEB] bg-[#F7F9F9] hover:border-[#0B555B]/35 hover:bg-white'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-2.5">
          <span className="text-[14px] font-semibold leading-snug text-[#14191A]">{label}</span>
          <span
            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
              selected ? 'border-[#0B555B] bg-[#0B555B] text-white' : 'border-[#A6B0B2] bg-white'
            }`}
          >
            {selected && <Check className="h-3 w-3 stroke-[2.5]" />}
          </span>
        </div>
        <p className="mt-1 text-[12px] leading-[1.45] text-[#5C6669]">{description}</p>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#DCE3E3]/80 pt-2.5 font-mono text-[11px]">
        <span className="uppercase tracking-wider text-[#7A8487]">{category}</span>
        <span className={`font-semibold tabular-nums ${selected ? 'text-[#0B555B]' : 'text-[#14191A]'}`}>
          {costLabel} · {effortWeeks}w
        </span>
      </div>
    </button>
  );
}

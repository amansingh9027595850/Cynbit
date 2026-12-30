import {
  COMPLEXITY_TIERS,
  DELIVERY_PACES,
  FEATURE_MODULES,
  SERVICE_PILLARS,
  USD_TO_INR_RATE,
  type ComplexityTierId,
  type DeliveryPaceId,
  type ProductSynergy,
  type ServicePillarId,
} from './data/catalog.js';

export interface ScopeInput {
  pillarId: ServicePillarId;
  moduleIds: string[];
  tierId: ComplexityTierId;
  paceId: DeliveryPaceId;
}

export interface LeadContext {
  fullName?: string;
  email?: string;
  company?: string;
  industry?: string;
  message?: string;
}

export interface SprintPhase {
  phase: string;
  title: string;
  weeks: string;
  deliverables: string[];
}

export interface LineItem {
  id: string;
  label: string;
  costUSD: number;
  effortWeeks: number;
  kind: 'base' | 'module' | 'tier-adjustment' | 'pace-adjustment';
}

export interface EstimateResult {
  pillar: {
    id: ServicePillarId;
    name: string;
    shortName: string;
  };
  tier: {
    id: ComplexityTierId;
    name: string;
  };
  pace: {
    id: DeliveryPaceId;
    name: string;
  };
  selectedModules: Array<{
    id: string;
    label: string;
    costUSD: number;
    effortWeeks: number;
  }>;
  lineItems: LineItem[];
  minCostUSD: number;
  maxCostUSD: number;
  targetCostUSD: number;
  minCostINR: number;
  maxCostINR: number;
  targetCostINR: number;
  estimatedWeeks: number;
  recommendedTeamSize: number;
  recommendedStack: string[];
  roadmap: SprintPhase[];
  synergies: ProductSynergy[];
  confidenceLabel: 'High' | 'Medium';
}

export function roundToNearest(value: number, step: number): number {
  return Math.round(value / step) * step;
}

export function calculateEstimate(input: ScopeInput): EstimateResult {
  const pillar = SERVICE_PILLARS.find((p) => p.id === input.pillarId);
  if (!pillar) {
    throw new Error(`Invalid service pillar: ${input.pillarId}`);
  }

  const tier = COMPLEXITY_TIERS.find((t) => t.id === input.tierId);
  if (!tier) {
    throw new Error(`Invalid complexity tier: ${input.tierId}`);
  }

  const pace = DELIVERY_PACES.find((p) => p.id === input.paceId);
  if (!pace) {
    throw new Error(`Invalid delivery pace: ${input.paceId}`);
  }

  const uniqueModuleIds = Array.from(new Set(input.moduleIds));
  const selectedModules = uniqueModuleIds
    .map((id) => FEATURE_MODULES.find((m) => m.id === id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  const modulesCost = selectedModules.reduce((sum, m) => sum + m.costUSD, 0);
  const modulesWeeks = selectedModules.reduce((sum, m) => sum + m.effortWeeks, 0);

  const subtotalUSD = pillar.baseCostUSD + modulesCost;
  const tieredUSD = subtotalUSD * tier.multiplier;
  const tierDeltaUSD = Math.round(tieredUSD - subtotalUSD);

  const finalUSD = tieredUSD * pace.costMultiplier;
  const paceDeltaUSD = Math.round(finalUSD - tieredUSD);

  const targetCostUSD = roundToNearest(finalUSD, 100);
  const minCostUSD = roundToNearest(targetCostUSD * 0.9, 100);
  const maxCostUSD = roundToNearest(targetCostUSD * 1.15, 100);

  const rawWeeks = (pillar.baseWeeks + modulesWeeks * 0.72) * tier.weekMultiplier * pace.weekMultiplier;
  const estimatedWeeks = Math.max(2, Math.ceil(rawWeeks));

  const recommendedTeamSize =
    input.tierId === 'enterprise' || input.paceId === 'accelerated' || selectedModules.length >= 6
      ? 4
      : selectedModules.length >= 3 || input.tierId === 'growth'
        ? 3
        : 2;

  const lineItems: LineItem[] = [
    {
      id: `base-${pillar.id}`,
      label: `${pillar.shortName} Foundation Architecture`,
      costUSD: pillar.baseCostUSD,
      effortWeeks: pillar.baseWeeks,
      kind: 'base',
    },
    ...selectedModules.map((m) => ({
      id: m.id,
      label: m.label,
      costUSD: m.costUSD,
      effortWeeks: m.effortWeeks,
      kind: 'module' as const,
    })),
  ];

  if (tierDeltaUSD > 0) {
    lineItems.push({
      id: `tier-${tier.id}`,
      label: `${tier.name} Hardening (${tier.multiplier}x)`,
      costUSD: tierDeltaUSD,
      effortWeeks: Number(((pillar.baseWeeks + modulesWeeks * 0.72) * (tier.weekMultiplier - 1)).toFixed(1)),
      kind: 'tier-adjustment',
    });
  }

  if (paceDeltaUSD > 0) {
    lineItems.push({
      id: `pace-${pace.id}`,
      label: `${pace.name} Allocation (+22%)`,
      costUSD: paceDeltaUSD,
      effortWeeks: 0,
      kind: 'pace-adjustment',
    });
  }

  const stackSet = new Set<string>(pillar.coreStack);
  for (const mod of selectedModules) {
    for (const tag of mod.stackTags) {
      stackSet.add(tag);
    }
  }

  const dWeeks = Math.max(1, Math.round(estimatedWeeks * 0.18));
  const bWeeks = Math.max(1, Math.round(estimatedWeeks * 0.45));
  const iWeeks = Math.max(1, Math.round(estimatedWeeks * 0.22));
  const lWeeks = Math.max(1, estimatedWeeks - (dWeeks + bWeeks + iWeeks));

  const w1End = dWeeks;
  const w2Start = w1End + 1;
  const w2End = w1End + bWeeks;
  const w3Start = w2End + 1;
  const w3End = w2End + iWeeks;
  const w4Start = w3End + 1;
  const w4End = Math.max(w4Start, estimatedWeeks + (lWeeks > 0 ? 0 : 0));

  const roadmap: SprintPhase[] = [
    {
      phase: 'Phase 01',
      title: 'Discovery & Architecture',
      weeks: w1End === 1 ? 'Week 1' : `Weeks 1–${w1End}`,
      deliverables: ['System architecture RFC', 'Data & API schema', 'UI wireframes & milestone plan'],
    },
    {
      phase: 'Phase 02',
      title: 'Core Engineering Sprint',
      weeks: `Weeks ${w2Start}–${w2End}`,
      deliverables: [
        `${pillar.shortName} foundation build`,
        selectedModules.length > 0 ? `${selectedModules.length} scoped feature module(s)` : 'Primary workflow APIs',
        'Iterative staging previews',
      ],
    },
    {
      phase: 'Phase 03',
      title: 'Integration & Hardening',
      weeks: w3Start > estimatedWeeks ? `Week ${estimatedWeeks}` : `Weeks ${w3Start}–${Math.min(w3End, estimatedWeeks)}`,
      deliverables: ['End-to-end QA & edge cases', 'Security & performance tuning', 'Observability & logging'],
    },
    {
      phase: 'Phase 04',
      title: 'Launch & Handover',
      weeks: w4Start >= w4End ? `Week ${w4End}` : `Weeks ${w4Start}–${w4End}`,
      deliverables: ['Production deployment', 'Documentation & runbook', 'Post-launch stabilization'],
    },
  ];

  const synergies: ProductSynergy[] = [];
  if (selectedModules.some((m) => m.id === 'reputation-ai') || input.pillarId === 'growth-seo') {
    synergies.push({
      product: 'Revio',
      reason: 'Aligned with AI reputation intelligence and review automation workflows.',
      benefit: 'Can accelerate go-live by reusing pre-built sentiment pipelines.',
    });
  }
  if (selectedModules.some((m) => m.id === 'property-ops')) {
    synergies.push({
      product: 'TenantEase',
      reason: 'Directly maps to Cynbit’s property management digital ecosystem.',
      benefit: 'Reduces custom boilerplate for tenant onboarding and billing.',
    });
  }
  if (input.pillarId === 'ai-agents' || selectedModules.some((m) => m.id === 'llm-rag')) {
    synergies.push({
      product: 'Cynbit Studio',
      reason: 'Shares AI evaluation patterns and structured workflow UX.',
      benefit: 'Proven prompt-engineering and user feedback loops.',
    });
  }
  if (synergies.length === 0) {
    synergies.push({
      product: 'BitElevate',
      reason: 'Optional engineering enablement and QA capacity.',
      benefit: 'Supports documentation, regression testing, and long-term maintenance.',
    });
  }

  return {
    pillar: { id: pillar.id, name: pillar.name, shortName: pillar.shortName },
    tier: { id: tier.id, name: tier.name },
    pace: { id: pace.id, name: pace.name },
    selectedModules: selectedModules.map((m) => ({
      id: m.id,
      label: m.label,
      costUSD: m.costUSD,
      effortWeeks: m.effortWeeks,
    })),
    lineItems,
    minCostUSD,
    maxCostUSD,
    targetCostUSD,
    minCostINR: roundToNearest(minCostUSD * USD_TO_INR_RATE, 10000),
    maxCostINR: roundToNearest(maxCostUSD * USD_TO_INR_RATE, 10000),
    targetCostINR: roundToNearest(targetCostUSD * USD_TO_INR_RATE, 10000),
    estimatedWeeks,
    recommendedTeamSize,
    recommendedStack: Array.from(stackSet),
    roadmap,
    synergies,
    confidenceLabel: selectedModules.length >= 2 ? 'High' : 'Medium',
  };
}

export function calculateLeadScore(estimate: EstimateResult, lead: LeadContext): {
  score: number;
  grade: 'Hot' | 'Warm' | 'Exploratory';
  factors: string[];
} {
  let score = 32;
  const factors: string[] = [];

  if (estimate.targetCostUSD >= 12000) {
    score += 22;
    factors.push('High-value scope ($12k+)');
  } else if (estimate.targetCostUSD >= 6500) {
    score += 14;
    factors.push('Mid-market scope ($6.5k+)');
  } else {
    score += 6;
    factors.push('Compact starter scope');
  }

  if (estimate.selectedModules.length >= 3) {
    score += 14;
    factors.push('Well-defined feature modules');
  } else if (estimate.selectedModules.length >= 1) {
    score += 8;
    factors.push('Initial modules selected');
  }

  if (estimate.pace.id === 'accelerated') {
    score += 10;
    factors.push('Accelerated timeline urgency');
  }

  if (lead.company && lead.company.trim().length >= 2) {
    score += 8;
    factors.push('Company context provided');
  }

  if (lead.email && !/@(gmail|yahoo|hotmail|outlook)\.com$/i.test(lead.email.trim())) {
    score += 8;
    factors.push('Work domain email');
  }

  if (lead.message && lead.message.trim().length >= 30) {
    score += 6;
    factors.push('Detailed problem brief');
  }

  const clamped = Math.min(100, Math.max(0, score));
  const grade = clamped >= 75 ? 'Hot' : clamped >= 52 ? 'Warm' : 'Exploratory';

  return { score: clamped, grade, factors };
}

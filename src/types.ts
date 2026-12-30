export type ServicePillarId = 'ai-agents' | 'full-stack' | 'cloud-realtime' | 'growth-seo';
export type ComplexityTierId = 'mvp' | 'growth' | 'enterprise';
export type DeliveryPaceId = 'standard' | 'accelerated';
export type CurrencyCode = 'USD' | 'INR';
export type BlueprintStatus = 'New' | 'Reviewed' | 'Qualified' | 'Proposal Sent';

export interface ServicePillar {
  id: ServicePillarId;
  name: string;
  shortName: string;
  tagline: string;
  baseCostUSD: number;
  baseWeeks: number;
  coreStack: string[];
  accentColor: string;
}

export interface FeatureModule {
  id: string;
  label: string;
  description: string;
  costUSD: number;
  effortWeeks: number;
  pillars: ServicePillarId[];
  stackTags: string[];
  category: 'Core' | 'Intelligence' | 'Scale' | 'Experience';
}

export interface ComplexityTier {
  id: ComplexityTierId;
  name: string;
  subtitle: string;
  multiplier: number;
  weekMultiplier: number;
  includes: string[];
}

export interface DeliveryPace {
  id: DeliveryPaceId;
  name: string;
  subtitle: string;
  costMultiplier: number;
  weekMultiplier: number;
}

export interface CatalogResponse {
  pillars: ServicePillar[];
  modules: FeatureModule[];
  tiers: ComplexityTier[];
  paces: DeliveryPace[];
  industries: string[];
  exchangeRate: number;
}

export interface ScopeInput {
  pillarId: ServicePillarId;
  moduleIds: string[];
  tierId: ComplexityTierId;
  paceId: DeliveryPaceId;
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

export interface ProductSynergy {
  product: 'Revio' | 'TenantEase' | 'Cynbit Studio' | 'BitElevate';
  reason: string;
  benefit: string;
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

export interface BlueprintRecord {
  id: string;
  createdAt: string;
  updatedAt: string;
  status: BlueprintStatus;
  currencyPreference: CurrencyCode;
  lead: {
    fullName: string;
    email: string;
    company: string;
    industry: string;
    message: string;
  };
  scope: ScopeInput;
  estimate: EstimateResult;
  qualification: {
    score: number;
    grade: 'Hot' | 'Warm' | 'Exploratory';
    factors: string[];
  };
  internalNote: string;
}

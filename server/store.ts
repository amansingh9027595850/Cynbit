import type { BlueprintStatus, CurrencyCode } from './data/catalog.js';
import { calculateEstimate, calculateLeadScore, type EstimateResult, type ScopeInput } from './estimator.js';
import { BlueprintModel } from './models.js';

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

function buildSeedRecords(): BlueprintRecord[] {
  const seeds: Array<{
    id: string;
    createdAt: string;
    status: BlueprintStatus;
    currencyPreference: CurrencyCode;
    lead: BlueprintRecord['lead'];
    scope: ScopeInput;
    internalNote: string;
  }> = [
    {
      id: 'CYN-2026-1042',
      createdAt: '2026-12-28T09:15:00.000Z',
      status: 'Qualified',
      currencyPreference: 'USD',
      lead: {
        fullName: 'Ananya Verma',
        email: 'ananya@kinetixops.io',
        company: 'Kinetix Ops',
        industry: 'SaaS & Technology',
        message: 'Looking to replace manual L1 support triage with a grounded RAG agent connected to Slack and HubSpot.',
      },
      scope: {
        pillarId: 'ai-agents',
        moduleIds: ['llm-rag', 'multi-agent', 'crm-integrations', 'admin-analytics'],
        tierId: 'growth',
        paceId: 'accelerated',
      },
      internalNote: 'Strong technical fit. Schedule architecture discovery with Dhawan.',
    },
    {
      id: 'CYN-2026-1041',
      createdAt: '2026-12-27T14:40:00.000Z',
      status: 'Proposal Sent',
      currencyPreference: 'INR',
      lead: {
        fullName: 'Rohan Kulkarni',
        email: 'rohan@jaipurstays.in',
        company: 'JaipurStays Group',
        industry: 'Real Estate & PropTech',
        message: 'We manage 140+ co-living units and need automated tenant onboarding, rent reminders, and maintenance tracking.',
      },
      scope: {
        pillarId: 'full-stack',
        moduleIds: ['property-ops', 'payments-billing', 'auth-rbac', 'admin-analytics'],
        tierId: 'growth',
        paceId: 'standard',
      },
      internalNote: 'TenantEase synergy pitch sent with phased rollout quote.',
    },
    {
      id: 'CYN-2026-1040',
      createdAt: '2026-12-26T11:20:00.000Z',
      status: 'Reviewed',
      currencyPreference: 'USD',
      lead: {
        fullName: 'Daniel Brooks',
        email: 'dbrooks@northstarcollab.com',
        company: 'Northstar Collab',
        industry: 'SaaS & Technology',
        message: 'Need a low-latency collaborative canvas backend using WebSockets and Redis with full CI/CD observability.',
      },
      scope: {
        pillarId: 'cloud-realtime',
        moduleIds: ['realtime-collab', 'auth-rbac', 'cicd-observability'],
        tierId: 'enterprise',
        paceId: 'standard',
      },
      internalNote: 'Confirm peak concurrent socket count before finalizing SLA.',
    },
    {
      id: 'CYN-2026-1039',
      createdAt: '2026-12-25T16:05:00.000Z',
      status: 'New',
      currencyPreference: 'INR',
      lead: {
        fullName: 'Meera Nair',
        email: 'meera@auraskincare.in',
        company: 'Aura Skincare D2C',
        industry: 'E-Commerce & Retail',
        message: 'We want faster Core Web Vitals, structured SEO schema, and automated sentiment replies for customer reviews.',
      },
      scope: {
        pillarId: 'growth-seo',
        moduleIds: ['seo-schema', 'reputation-ai', 'design-system'],
        tierId: 'mvp',
        paceId: 'standard',
      },
      internalNote: '',
    },
  ];

  return seeds.map((item) => {
    const estimate = calculateEstimate(item.scope);
    const qualification = calculateLeadScore(estimate, item.lead);
    return {
      ...item,
      updatedAt: item.createdAt,
      estimate,
      qualification,
    };
  });
}

export async function seedBlueprintsIfEmpty(): Promise<void> {
  const count = await BlueprintModel.countDocuments();
  if (count === 0) {
    const seeded = buildSeedRecords();
    await BlueprintModel.insertMany(seeded);
    console.log(`[DB] Seeded ${seeded.length} sample blueprints into MongoDB.`);
  }
}

export async function readBlueprints(): Promise<BlueprintRecord[]> {
  const docs = await BlueprintModel.find({}, { _id: 0 }).sort({ createdAt: -1 }).lean();
  return docs as unknown as BlueprintRecord[];
}

export async function createBlueprint(input: {
  lead: BlueprintRecord['lead'];
  scope: ScopeInput;
  currencyPreference: CurrencyCode;
}): Promise<BlueprintRecord> {
  const estimate = calculateEstimate(input.scope);
  const qualification = calculateLeadScore(estimate, input.lead);

  const randomSuffix = Math.floor(1100 + Math.random() * 8800);
  const now = new Date().toISOString();

  const record: BlueprintRecord = {
    id: `CYN-2026-${randomSuffix}`,
    createdAt: now,
    updatedAt: now,
    status: 'New',
    currencyPreference: input.currencyPreference,
    lead: input.lead,
    scope: input.scope,
    estimate,
    qualification,
    internalNote: '',
  };

  await BlueprintModel.create(record);
  return record;
}

export async function updateBlueprint(
  id: string,
  patch: { status?: BlueprintStatus; internalNote?: string },
): Promise<BlueprintRecord | null> {
  const updateFields: Record<string, string> = {
    updatedAt: new Date().toISOString(),
  };
  if (patch.status !== undefined) updateFields.status = patch.status;
  if (patch.internalNote !== undefined) updateFields.internalNote = patch.internalNote;

  const updated = await BlueprintModel.findOneAndUpdate(
    { id },
    { $set: updateFields },
    { returnDocument: 'after', projection: { _id: 0 } },
  ).lean();

  return (updated as unknown as BlueprintRecord | null) ?? null;
}

export async function deleteBlueprint(id: string): Promise<boolean> {
  const res = await BlueprintModel.deleteOne({ id });
  return res.deletedCount > 0;
}

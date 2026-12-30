import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { BlueprintStatus, CurrencyCode } from './data/catalog.js';
import { calculateEstimate, calculateLeadScore, type EstimateResult, type ScopeInput } from './estimator.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'blueprints.json');
const TEMP_FILE = path.join(DATA_DIR, 'blueprints.tmp.json');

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

async function ensureStoreFile(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    const seeded = buildSeedRecords();
    await fs.writeFile(DATA_FILE, JSON.stringify(seeded, null, 2), 'utf-8');
  }
}

export async function readBlueprints(): Promise<BlueprintRecord[]> {
  await ensureStoreFile();
  const raw = await fs.readFile(DATA_FILE, 'utf-8');
  const parsed = JSON.parse(raw) as BlueprintRecord[];
  return parsed.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

async function writeBlueprints(records: BlueprintRecord[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(TEMP_FILE, JSON.stringify(records, null, 2), 'utf-8');
  await fs.rename(TEMP_FILE, DATA_FILE);
}

export async function createBlueprint(input: {
  lead: BlueprintRecord['lead'];
  scope: ScopeInput;
  currencyPreference: CurrencyCode;
}): Promise<BlueprintRecord> {
  const existing = await readBlueprints();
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

  existing.unshift(record);
  await writeBlueprints(existing);
  return record;
}

export async function updateBlueprint(
  id: string,
  patch: { status?: BlueprintStatus; internalNote?: string },
): Promise<BlueprintRecord | null> {
  const existing = await readBlueprints();
  const index = existing.findIndex((r) => r.id === id);
  if (index === -1) return null;

  const updated: BlueprintRecord = {
    ...existing[index],
    status: patch.status ?? existing[index].status,
    internalNote: patch.internalNote ?? existing[index].internalNote,
    updatedAt: new Date().toISOString(),
  };

  existing[index] = updated;
  await writeBlueprints(existing);
  return updated;
}

export async function deleteBlueprint(id: string): Promise<boolean> {
  const existing = await readBlueprints();
  const filtered = existing.filter((r) => r.id !== id);
  if (filtered.length === existing.length) return false;
  await writeBlueprints(filtered);
  return true;
}

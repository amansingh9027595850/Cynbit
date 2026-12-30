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

export interface ProductSynergy {
  product: 'Revio' | 'TenantEase' | 'Cynbit Studio' | 'BitElevate';
  reason: string;
  benefit: string;
}

export const USD_TO_INR_RATE = 84;

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'ai-agents',
    name: 'Autonomous AI Agents & Automation',
    shortName: 'AI Agents',
    tagline: 'Proactive goal-driven agents, custom LLM pipelines, and automated workflows.',
    baseCostUSD: 4200,
    baseWeeks: 4,
    coreStack: ['Python', 'FastAPI', 'OpenAI / Gemini API', 'LangGraph', 'PostgreSQL + pgvector'],
    accentColor: 'cyan',
  },
  {
    id: 'full-stack',
    name: 'Full-Stack Web & SaaS Development',
    shortName: 'Full-Stack App',
    tagline: 'High-performance digital architecture, modern UI/UX, and scalable APIs.',
    baseCostUSD: 3600,
    baseWeeks: 4,
    coreStack: ['React 19', 'TypeScript', 'Next.js / Vite', 'Node.js', 'PostgreSQL'],
    accentColor: 'violet',
  },
  {
    id: 'cloud-realtime',
    name: 'Cloud Architecture & Real-Time Engines',
    shortName: 'Cloud & Real-Time',
    tagline: 'Zero-latency WebSocket/CRDT infrastructure, CI/CD, and cloud modernization.',
    baseCostUSD: 4800,
    baseWeeks: 5,
    coreStack: ['TypeScript', 'Node.js', 'WebSockets', 'Redis', 'Docker', 'AWS / GCP'],
    accentColor: 'emerald',
  },
  {
    id: 'growth-seo',
    name: 'Technical SEO & Conversion Systems',
    shortName: 'Growth & SEO',
    tagline: 'Core Web Vitals optimization, structured data, analytics, and lead funnels.',
    baseCostUSD: 2100,
    baseWeeks: 2.5,
    coreStack: ['Next.js SSR', 'Schema.org JSON-LD', 'Lighthouse CI', 'GA4 / PostHog', 'Edge CDN'],
    accentColor: 'amber',
  },
];

export const FEATURE_MODULES: FeatureModule[] = [
  {
    id: 'llm-rag',
    label: 'Custom RAG Knowledge Pipeline',
    description: 'Vector indexing, document chunking, citations, and grounded LLM answers.',
    costUSD: 2200,
    effortWeeks: 2,
    pillars: ['ai-agents', 'full-stack'],
    stackTags: ['pgvector', 'Embeddings API', 'Hybrid Search'],
    category: 'Intelligence',
  },
  {
    id: 'multi-agent',
    label: 'Multi-Agent Workflow Orchestrator',
    description: 'Tool-calling agents with human-in-the-loop approvals, retries, and audit logs.',
    costUSD: 2600,
    effortWeeks: 2.5,
    pillars: ['ai-agents'],
    stackTags: ['LangGraph', 'Queue Workers', 'Webhook Triggers'],
    category: 'Intelligence',
  },
  {
    id: 'auth-rbac',
    label: 'Auth, SSO & Role-Based Access',
    description: 'JWT/session auth, organization workspaces, and granular permissions.',
    costUSD: 1100,
    effortWeeks: 1,
    pillars: ['ai-agents', 'full-stack', 'cloud-realtime'],
    stackTags: ['OAuth 2.0', 'RBAC Middleware', 'Audit Trail'],
    category: 'Core',
  },
  {
    id: 'admin-analytics',
    label: 'Admin Console & Live Analytics',
    description: 'KPI dashboard, filtering, CSV/PDF exports, and operational triage tools.',
    costUSD: 1600,
    effortWeeks: 1.5,
    pillars: ['ai-agents', 'full-stack', 'cloud-realtime', 'growth-seo'],
    stackTags: ['REST API', 'Recharts / Telemetry', 'Role Views'],
    category: 'Core',
  },
  {
    id: 'payments-billing',
    label: 'Payments & Subscription Billing',
    description: 'Stripe / Razorpay checkout, plans, invoicing, and webhook reconciliation.',
    costUSD: 1400,
    effortWeeks: 1.2,
    pillars: ['full-stack', 'ai-agents'],
    stackTags: ['Stripe', 'Razorpay', 'Idempotent Webhooks'],
    category: 'Core',
  },
  {
    id: 'realtime-collab',
    label: 'WebSocket Real-Time Collaboration',
    description: 'Live presence, instant notifications, and conflict-free state sync.',
    costUSD: 2400,
    effortWeeks: 2,
    pillars: ['cloud-realtime', 'full-stack'],
    stackTags: ['Socket.io / WS', 'Redis Pub/Sub', 'CRDT Sync'],
    category: 'Scale',
  },
  {
    id: 'crm-integrations',
    label: 'CRM & Third-Party Integrations',
    description: 'Bi-directional sync with HubSpot, Slack, WhatsApp, or internal ERPs.',
    costUSD: 1500,
    effortWeeks: 1.2,
    pillars: ['ai-agents', 'full-stack', 'growth-seo'],
    stackTags: ['REST / GraphQL', 'Rate Limiter', 'Retry Queue'],
    category: 'Scale',
  },
  {
    id: 'cicd-observability',
    label: 'CI/CD, Containers & Observability',
    description: 'Automated tests, Docker builds, structured logs, alerts, and health checks.',
    costUSD: 1700,
    effortWeeks: 1.5,
    pillars: ['cloud-realtime', 'full-stack', 'ai-agents'],
    stackTags: ['GitHub Actions', 'Docker', 'OpenTelemetry'],
    category: 'Scale',
  },
  {
    id: 'design-system',
    label: 'Responsive UI System & Motion',
    description: 'Accessible component library, dark/light tokens, and mobile-first layouts.',
    costUSD: 1300,
    effortWeeks: 1.2,
    pillars: ['full-stack', 'growth-seo'],
    stackTags: ['Tailwind CSS', 'WCAG AA', 'Design Tokens'],
    category: 'Experience',
  },
  {
    id: 'seo-schema',
    label: 'Technical SEO & Core Web Vitals',
    description: 'Dynamic sitemaps, JSON-LD schema, LCP/CLS tuning, and meta automation.',
    costUSD: 950,
    effortWeeks: 1,
    pillars: ['growth-seo', 'full-stack'],
    stackTags: ['JSON-LD', 'Lighthouse CI', 'SSR/ISR'],
    category: 'Experience',
  },
  {
    id: 'reputation-ai',
    label: 'AI Review & Sentiment Automation',
    description: 'Automated review replies, sentiment scoring, and brand health tracking.',
    costUSD: 1450,
    effortWeeks: 1.2,
    pillars: ['ai-agents', 'growth-seo'],
    stackTags: ['Sentiment NLP', 'Revio Engine', 'Digest Alerts'],
    category: 'Intelligence',
  },
  {
    id: 'property-ops',
    label: 'Tenant & Property Workflow Suite',
    description: 'Digital onboarding, rent reminders, maintenance tickets, and owner portals.',
    costUSD: 1850,
    effortWeeks: 1.8,
    pillars: ['full-stack', 'cloud-realtime'],
    stackTags: ['TenantEase Core', 'Scheduled Jobs', 'Document Vault'],
    category: 'Core',
  },
];

export const COMPLEXITY_TIERS: ComplexityTier[] = [
  {
    id: 'mvp',
    name: 'MVP Launch',
    subtitle: 'Validate fast with core user journeys',
    multiplier: 1.0,
    weekMultiplier: 1.0,
    includes: ['Core architecture', 'Staging & prod deploy', '2-week launch support'],
  },
  {
    id: 'growth',
    name: 'Growth Scale',
    subtitle: 'Production hardening & analytics',
    multiplier: 1.38,
    weekMultiplier: 1.28,
    includes: ['Automated test suite', 'Monitoring & alerts', 'Performance optimization'],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Architecture',
    subtitle: 'High-availability, compliance & SLA',
    multiplier: 1.85,
    weekMultiplier: 1.62,
    includes: ['Multi-region resilience', 'Security review & RBAC', 'Dedicated architect'],
  },
];

export const DELIVERY_PACES: DeliveryPace[] = [
  {
    id: 'standard',
    name: 'Standard Cadence',
    subtitle: 'Balanced velocity & predictable sprints',
    costMultiplier: 1.0,
    weekMultiplier: 1.0,
  },
  {
    id: 'accelerated',
    name: 'Accelerated Sprint',
    subtitle: 'Dedicated parallel engineering pod (+22%)',
    costMultiplier: 1.22,
    weekMultiplier: 0.78,
  },
];

export const INDUSTRIES = [
  'SaaS & Technology',
  'Real Estate & PropTech',
  'FinTech & Payments',
  'Healthcare & Wellness',
  'E-Commerce & Retail',
  'Education & EdTech',
  'Hospitality & Services',
  'Logistics & Manufacturing',
];

import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateEstimate, calculateLeadScore } from '../dist-server/estimator.js';

test('calculates valid AI Agents Growth estimate with USD and INR ranges', () => {
  const estimate = calculateEstimate({
    pillarId: 'ai-agents',
    moduleIds: ['llm-rag', 'admin-analytics'],
    tierId: 'growth',
    paceId: 'standard',
  });

  assert.equal(estimate.pillar.id, 'ai-agents');
  assert.ok(estimate.minCostUSD < estimate.targetCostUSD);
  assert.ok(estimate.targetCostUSD < estimate.maxCostUSD);
  assert.ok(estimate.targetCostINR > estimate.targetCostUSD * 70);
  assert.ok(estimate.estimatedWeeks >= 4);
  assert.equal(estimate.roadmap.length, 4);
  assert.equal(estimate.confidenceLabel, 'High');
  assert.ok(estimate.synergies.some((s) => s.product === 'Cynbit Studio'));
});

test('accelerated pace increases cost and compresses timeline', () => {
  const standard = calculateEstimate({
    pillarId: 'full-stack',
    moduleIds: ['auth-rbac', 'payments-billing', 'admin-analytics'],
    tierId: 'growth',
    paceId: 'standard',
  });

  const accelerated = calculateEstimate({
    pillarId: 'full-stack',
    moduleIds: ['auth-rbac', 'payments-billing', 'admin-analytics'],
    tierId: 'growth',
    paceId: 'accelerated',
  });

  assert.ok(accelerated.targetCostUSD > standard.targetCostUSD);
  assert.ok(accelerated.estimatedWeeks <= standard.estimatedWeeks);
});

test('detects TenantEase synergy when property-ops module is selected', () => {
  const estimate = calculateEstimate({
    pillarId: 'full-stack',
    moduleIds: ['property-ops'],
    tierId: 'mvp',
    paceId: 'standard',
  });

  assert.ok(estimate.synergies.some((s) => s.product === 'TenantEase'));
});

test('detects Revio synergy when reputation-ai module is selected', () => {
  const estimate = calculateEstimate({
    pillarId: 'growth-seo',
    moduleIds: ['reputation-ai'],
    tierId: 'mvp',
    paceId: 'standard',
  });

  assert.ok(estimate.synergies.some((s) => s.product === 'Revio'));
});

test('lead qualification scores high-intent work-email enterprise scope as Hot', () => {
  const estimate = calculateEstimate({
    pillarId: 'ai-agents',
    moduleIds: ['llm-rag', 'multi-agent', 'crm-integrations', 'auth-rbac'],
    tierId: 'enterprise',
    paceId: 'accelerated',
  });

  const qualification = calculateLeadScore(estimate, {
    fullName: 'Ananya Verma',
    email: 'ananya@acme-enterprise.io',
    company: 'Acme Enterprise',
    industry: 'SaaS & Technology',
    message: 'We need an autonomous AI agent workflow integrated with Slack and HubSpot for L1 triage.',
  });

  assert.equal(qualification.grade, 'Hot');
  assert.ok(qualification.score >= 75);
  assert.ok(qualification.factors.length >= 4);
});

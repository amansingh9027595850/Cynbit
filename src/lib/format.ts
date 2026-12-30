import type { BlueprintRecord, CurrencyCode, EstimateResult } from '../types';

export function formatMoney(amount: number, currency: CurrencyCode): string {
  if (currency === 'INR') {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatRange(estimate: EstimateResult, currency: CurrencyCode): string {
  if (currency === 'INR') {
    return `${formatMoney(estimate.minCostINR, 'INR')} – ${formatMoney(estimate.maxCostINR, 'INR')}`;
  }
  return `${formatMoney(estimate.minCostUSD, 'USD')} – ${formatMoney(estimate.maxCostUSD, 'USD')}`;
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en-IN', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(iso));
}

export function buildBlueprintMarkdown(
  estimate: EstimateResult,
  currency: CurrencyCode,
  meta?: Pick<BlueprintRecord, 'id' | 'lead' | 'qualification' | 'createdAt'>,
): string {
  const lines: string[] = [
    `# Cynbit Project Architecture Brief`,
    meta ? `**Tracking ID:** \`${meta.id}\`  ` : `**Status:** Draft Scope  `,
    meta ? `**Generated:** ${formatDate(meta.createdAt)}  ` : '',
    `**Prepared by:** Cynbit Technologies — Blueprint & Scope Intelligence Engine`,
    '',
    '## 1. Executive Summary',
    `- **Service Pillar:** ${estimate.pillar.name}`,
    `- **Architecture Tier:** ${estimate.tier.name}`,
    `- **Delivery Cadence:** ${estimate.pace.name}`,
    `- **Estimated Investment (${currency}):** ${formatRange(estimate, currency)}`,
    `- **Estimated Timeline:** ${estimate.estimatedWeeks} weeks (${estimate.recommendedTeamSize}-person pod)`,
    `- **Confidence:** ${estimate.confidenceLabel}`,
    meta ? `- **Lead Score:** ${meta.qualification.score}/100 (${meta.qualification.grade})` : '',
    '',
  ];

  if (meta) {
    lines.push(
      '## 2. Client Context',
      `- **Name:** ${meta.lead.fullName}`,
      `- **Email:** ${meta.lead.email}`,
      `- **Company:** ${meta.lead.company || 'Not specified'}`,
      `- **Industry:** ${meta.lead.industry}`,
      `- **Brief:** ${meta.lead.message || 'N/A'}`,
      '',
    );
  }

  lines.push('## 3. Itemized Scope Breakdown', '| Component | Estimate (USD) | Effort (wks) |', '| --- | ---: | ---: |');
  for (const item of estimate.lineItems) {
    lines.push(`| ${item.label} | $${item.costUSD.toLocaleString('en-US')} | ${item.effortWeeks.toFixed(1)} |`);
  }
  lines.push('');

  lines.push('## 4. Recommended Tech Stack', estimate.recommendedStack.map((t) => `- ${t}`).join('\n'), '');

  lines.push('## 5. Sprint Delivery Roadmap');
  for (const p of estimate.roadmap) {
    lines.push(`### ${p.phase}: ${p.title} (${p.weeks})`, ...p.deliverables.map((d) => `- ${d}`), '');
  }

  lines.push('## 6. Cynbit Ecosystem Synergies');
  for (const s of estimate.synergies) {
    lines.push(`- **${s.product}:** ${s.reason} *(${s.benefit})*`);
  }

  lines.push(
    '',
    '---',
    '*Contact: opportunities@cynbit.in · 32/115 Pratap Nagar, Jaipur, Rajasthan 302033 · https://www.cynbit.in/*',
  );

  return lines.filter((line) => line !== undefined).join('\n');
}

export function downloadTextFile(filename: string, content: string, mimeType = 'text/markdown;charset=utf-8'): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

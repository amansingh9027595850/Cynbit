import {
  ChevronDown,
  ChevronUp,
  Download,
  RefreshCw,
  Save,
  Search,
  Trash2,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { api } from '../lib/api';
import {
  buildBlueprintMarkdown,
  downloadTextFile,
  formatDate,
  formatMoney,
  formatRange,
} from '../lib/format';
import type { BlueprintRecord, BlueprintStatus, CurrencyCode } from '../types';

interface TriageDashboardProps {
  blueprints: BlueprintRecord[];
  currency: CurrencyCode;
  exchangeRate: number;
  loading: boolean;
  onRefresh: () => void;
  onUpdated: (updated: BlueprintRecord) => void;
  onDeleted: (id: string) => void;
}

const STATUS_OPTIONS: BlueprintStatus[] = ['New', 'Reviewed', 'Qualified', 'Proposal Sent'];

const STATUS_STYLES: Record<BlueprintStatus, string> = {
  New: 'border-[#00288E]/30 bg-[#EFF4FF] text-[#002584]',
  Reviewed: 'border-[#B45309]/30 bg-[#FEF3C7] text-[#78350F]',
  Qualified: 'border-[#15803D]/30 bg-[#DCFCE7] text-[#14532D]',
  'Proposal Sent': 'border-[#78716C]/40 bg-[#ECE9E3] text-[#1C1917]',
};

export function TriageDashboard({
  blueprints,
  currency,
  exchangeRate,
  loading,
  onRefresh,
  onUpdated,
  onDeleted,
}: TriageDashboardProps) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [expandedId, setExpandedId] = useState<string | null>(blueprints[0]?.id ?? null);
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blueprints.filter((bp) => {
      if (statusFilter !== 'ALL' && bp.status !== statusFilter) return false;
      if (!q) return true;
      return (
        bp.id.toLowerCase().includes(q) ||
        bp.lead.fullName.toLowerCase().includes(q) ||
        bp.lead.company.toLowerCase().includes(q) ||
        bp.estimate.pillar.name.toLowerCase().includes(q) ||
        bp.lead.industry.toLowerCase().includes(q)
      );
    });
  }, [blueprints, query, statusFilter]);

  const metrics = useMemo(() => {
    const total = blueprints.length;
    const pipelineUSD = blueprints.reduce((sum, bp) => sum + bp.estimate.targetCostUSD, 0);
    const avgScore =
      total > 0
        ? Math.round(blueprints.reduce((sum, bp) => sum + bp.qualification.score, 0) / total)
        : 0;
    const hotCount = blueprints.filter((bp) => bp.qualification.grade === 'Hot').length;
    return { total, pipelineUSD, avgScore, hotCount };
  }, [blueprints]);

  const showToast = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(null), 2600);
  };

  const handleStatusChange = async (bp: BlueprintRecord, status: BlueprintStatus) => {
    setSavingId(bp.id);
    try {
      const updated = await api.updateBlueprint(bp.id, { status });
      onUpdated(updated);
      showToast(`${bp.id} moved to ${status}`);
    } finally {
      setSavingId(null);
    }
  };

  const handleSaveNote = async (bp: BlueprintRecord) => {
    const draft = noteDrafts[bp.id] ?? bp.internalNote;
    setSavingId(bp.id);
    try {
      const updated = await api.updateBlueprint(bp.id, { internalNote: draft });
      onUpdated(updated);
      showToast(`Saved note on ${bp.id}`);
    } finally {
      setSavingId(null);
    }
  };

  const handleDelete = async (bp: BlueprintRecord) => {
    setSavingId(bp.id);
    try {
      await api.deleteBlueprint(bp.id);
      onDeleted(bp.id);
      showToast(`Deleted ${bp.id}`);
    } finally {
      setSavingId(null);
    }
  };

  return (
    <section className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-10">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#D6D3CD] pb-6">
        <div>
          <p className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#00288E]">
            Internal Engineering Board · REST API Ledger
          </p>
          <h1 className="mt-1 font-display text-[28px] font-semibold tracking-[-0.02em] text-[#1C1917] sm:text-[32px]">
            Blueprint Triage Dashboard
          </h1>
          <p className="mt-1 text-[14px] text-[#57534E]">
            Structured submissions arrive pre-scored with itemized estimates, stack tags, and
            persistent review workflow state.
          </p>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="mech-transition inline-flex items-center gap-2 rounded-[4px] border border-[#78716C] bg-white px-4 py-2 text-[13px] font-medium text-[#1C1917] hover:border-[#1C1917] disabled:opacity-60"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Pipeline</span>
        </button>
      </div>

      {feedback && (
        <div className="mt-4 rounded-[4px] border border-[#15803D]/30 bg-[#DCFCE7] px-4 py-2 font-mono text-[12px] font-medium text-[#14532D]">
          {feedback}
        </div>
      )}

      {/* KPI Strip */}
      <div className="mt-6 grid overflow-hidden rounded-[6px] border border-[#D6D3CD] bg-white sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#D6D3CD]">
        {[
          { label: 'Total Blueprints', value: String(metrics.total), sub: 'Persisted in API store' },
          {
            label: `Pipeline Value (${currency})`,
            value: formatMoney(
              metrics.pipelineUSD * (currency === 'INR' ? exchangeRate : 1),
              currency,
            ),
            sub: 'Target midpoint sum',
          },
          {
            label: 'Avg Lead Score',
            value: `${metrics.avgScore}/100`,
            sub: 'Deterministic scoring',
          },
          {
            label: 'Hot Leads (75+)',
            value: String(metrics.hotCount),
            sub: 'Ready for architect call',
            accent: true,
          },
        ].map((kpi) => (
          <div key={kpi.label} className="p-5">
            <p className="text-[12px] font-medium text-[#57534E]">{kpi.label}</p>
            <p
              className={`mt-1 font-mono text-[24px] font-semibold tracking-[-0.02em] tabular-nums ${
                kpi.accent ? 'text-[#AC3400]' : 'text-[#1C1917]'
              }`}
            >
              {kpi.value}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#78716C]">{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[240px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by ID, client, company, track, or industry..."
            className="w-full rounded-[4px] border border-[#D6D3CD] bg-white py-2 pl-9 pr-3 text-[14px] text-[#1C1917] placeholder:text-[#78716C] focus:border-[#00288E] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by status">
          {['ALL', ...STATUS_OPTIONS].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`mech-transition rounded-[4px] border px-3 py-1.5 text-[12px] font-medium ${
                statusFilter === status
                  ? 'border-[#00288E] bg-[#EFF4FF] text-[#00288E]'
                  : 'border-[#D6D3CD] bg-white text-[#57534E] hover:border-[#78716C] hover:text-[#1C1917]'
              }`}
            >
              {status === 'ALL' ? 'All' : status}
            </button>
          ))}
        </div>
      </div>

      {/* Structured Ledger */}
      <div className="mt-5 overflow-hidden rounded-[6px] border border-[#D6D3CD] bg-white divide-y divide-[#D6D3CD]">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-[14px] text-[#57534E]">
            No blueprints match your current filter. Submit a new scope from the Scope Builder.
          </div>
        ) : (
          filtered.map((bp) => {
            const expanded = expandedId === bp.id;
            const draft = noteDrafts[bp.id] ?? bp.internalNote;
            const isHot = bp.qualification.grade === 'Hot';
            return (
              <article key={bp.id}>
                <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 hover:bg-[#F9F8F6] mech-transition">
                  <div className="min-w-[240px] flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[12px] font-semibold text-[#00288E] tabular-nums">
                        {bp.id}
                      </span>
                      <span
                        className={`rounded-[4px] border px-2 py-0.5 text-[11px] font-semibold ${STATUS_STYLES[bp.status]}`}
                      >
                        {bp.status}
                      </span>
                      <span
                        className={`rounded-[4px] border px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${
                          isHot
                            ? 'border-[#AC3400]/30 bg-[#FFEDE8] text-[#AC3400]'
                            : 'border-[#D6D3CD] bg-[#F3F1ED] text-[#57534E]'
                        }`}
                      >
                        Score {bp.qualification.score} ({bp.qualification.grade})
                      </span>
                    </div>

                    <h2 className="mt-1.5 font-display text-[16px] font-semibold text-[#1C1917]">
                      {bp.lead.fullName}
                      {bp.lead.company && (
                        <span className="font-normal text-[#57534E]"> · {bp.lead.company}</span>
                      )}
                    </h2>
                    <p className="mt-0.5 text-[13px] text-[#57534E]">
                      {bp.estimate.pillar.name} · {bp.lead.industry} ·{' '}
                      <span className="font-mono text-[12px] tabular-nums">
                        {formatDate(bp.createdAt)}
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <div className="text-right">
                      <div className="font-mono text-[14px] font-semibold text-[#1C1917] tabular-nums">
                        {formatRange(bp.estimate, currency)}
                      </div>
                      <div className="font-mono text-[12px] text-[#57534E] tabular-nums">
                        {bp.estimate.estimatedWeeks}w · {bp.estimate.selectedModules.length} modules
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setExpandedId(expanded ? null : bp.id)}
                      className={`mech-transition inline-flex items-center gap-1 rounded-[4px] border px-3 py-1.5 text-[12px] font-medium ${
                        expanded
                          ? 'border-[#00288E] bg-[#EFF4FF] text-[#00288E]'
                          : 'border-[#78716C] bg-white text-[#1C1917] hover:border-[#1C1917]'
                      }`}
                      aria-expanded={expanded}
                    >
                      <span>{expanded ? 'Collapse' : 'Inspect'}</span>
                      {expanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {expanded && (
                  <div className="border-t border-[#D6D3CD] bg-[#F3F1ED] px-5 py-5">
                    <div className="grid gap-6 lg:grid-cols-12">
                      <div className="space-y-4 lg:col-span-7">
                        <div>
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#57534E]">
                            Client Brief
                          </p>
                          <p className="mt-1 text-[14px] leading-[1.55] text-[#1C1917]">
                            {bp.lead.message || 'No additional notes provided.'}
                          </p>
                          <p className="mt-1 font-mono text-[12px] text-[#57534E]">
                            Contact: {bp.lead.email}
                          </p>
                        </div>

                        <div>
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#57534E]">
                            Suggested Stack
                          </p>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {bp.estimate.recommendedStack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-[4px] border border-[#D6D3CD] bg-white px-2 py-0.5 font-mono text-[11px] text-[#1C1917]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#57534E]">
                            Qualification Signals
                          </p>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {bp.qualification.factors.map((f) => (
                              <span
                                key={f}
                                className="rounded-[4px] border border-[#15803D]/25 bg-[#DCFCE7] px-2 py-0.5 text-[12px] text-[#14532D]"
                              >
                                {f}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3.5 lg:col-span-5">
                        <div>
                          <label
                            htmlFor={`status-${bp.id}`}
                            className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#57534E]"
                          >
                            Pipeline Status
                          </label>
                          <select
                            id={`status-${bp.id}`}
                            value={bp.status}
                            disabled={savingId === bp.id}
                            onChange={(e) =>
                              handleStatusChange(bp, e.target.value as BlueprintStatus)
                            }
                            className="mt-1.5 w-full rounded-[4px] border border-[#78716C] bg-white px-3 py-2 text-[13px] text-[#1C1917] focus:border-[#00288E] focus:outline-none"
                          >
                            {STATUS_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor={`note-${bp.id}`}
                            className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#57534E]"
                          >
                            Internal Reviewer Note
                          </label>
                          <textarea
                            id={`note-${bp.id}`}
                            rows={2}
                            value={draft}
                            onChange={(e) =>
                              setNoteDrafts((prev) => ({ ...prev, [bp.id]: e.target.value }))
                            }
                            placeholder="Add architect follow-up or technical risk note..."
                            className="mt-1.5 w-full rounded-[4px] border border-[#78716C] bg-white px-3 py-2 text-[13px] text-[#1C1917] placeholder:text-[#78716C] focus:border-[#00288E] focus:outline-none"
                          />
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-0.5">
                          <button
                            type="button"
                            disabled={savingId === bp.id}
                            onClick={() => handleSaveNote(bp)}
                            className="mech-transition inline-flex items-center gap-1.5 rounded-[4px] bg-[#00288E] px-3 py-1.5 text-[12px] font-medium text-white hover:bg-[#1E40AF] disabled:opacity-60"
                          >
                            <Save className="h-3.5 w-3.5" />
                            <span>Save Note</span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              downloadTextFile(
                                `${bp.id.toLowerCase()}-brief.md`,
                                buildBlueprintMarkdown(bp.estimate, currency, bp),
                              )
                            }
                            className="mech-transition inline-flex items-center gap-1.5 rounded-[4px] border border-[#78716C] bg-white px-3 py-1.5 text-[12px] font-medium text-[#1C1917] hover:border-[#1C1917]"
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>Export .md</span>
                          </button>

                          <button
                            type="button"
                            disabled={savingId === bp.id}
                            onClick={() => handleDelete(bp)}
                            className="mech-transition ml-auto inline-flex items-center gap-1 rounded-[4px] border border-[#BA1A1A]/35 bg-[#FFDAD6]/60 px-2.5 py-1.5 text-[12px] font-medium text-[#93000A] hover:bg-[#FFDAD6] disabled:opacity-60"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}

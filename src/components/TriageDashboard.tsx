import {
  ChevronDown,
  ChevronUp,
  Download,
  Flame,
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
  New: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-200',
  Reviewed: 'border-amber-500/40 bg-amber-500/10 text-amber-200',
  Qualified: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200',
  'Proposal Sent': 'border-violet-500/40 bg-violet-500/10 text-violet-200',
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
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-violet-300">
            Internal Engineering Board · REST API Live View
          </span>
          <h1 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
            Blueprint Triage Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Every structured submission arrives pre-scored with scope line items, recommended stack,
            and persistent triage workflow state.
          </p>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-white disabled:opacity-60"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Pipeline</span>
        </button>
      </div>

      {feedback && (
        <div className="mt-4 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-200">
          {feedback}
        </div>
      )}

      {/* KPI Row */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
          { label: 'Avg Lead Score', value: `${metrics.avgScore}/100`, sub: 'Auto-qualified on submit' },
          { label: 'Hot Leads (75+)', value: String(metrics.hotCount), sub: 'Ready for architect call' },
        ].map((kpi) => (
          <div key={kpi.label} className="glass-panel rounded-2xl p-4">
            <p className="text-xs text-slate-400">{kpi.label}</p>
            <p className="mt-1 font-display text-2xl font-bold text-white">{kpi.value}</p>
            <p className="mt-1 font-mono text-[10px] text-slate-500">{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by ID, client, company, track, or industry..."
            className="w-full rounded-xl border border-slate-800 bg-slate-900/80 py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by status">
          {['ALL', ...STATUS_OPTIONS].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                statusFilter === status
                  ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-200'
                  : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-200'
              }`}
            >
              {status === 'ALL' ? 'All' : status}
            </button>
          ))}
        </div>
      </div>

      {/* Records List */}
      <div className="mt-5 space-y-3">
        {filtered.length === 0 ? (
          <div className="glass-panel rounded-2xl p-10 text-center text-sm text-slate-400">
            No blueprints match your current filter. Try submitting a new scope from the Scope
            Builder.
          </div>
        ) : (
          filtered.map((bp) => {
            const expanded = expandedId === bp.id;
            const draft = noteDrafts[bp.id] ?? bp.internalNote;
            return (
              <article key={bp.id} className="glass-panel rounded-2xl overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
                  <div className="min-w-[220px] flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-cyan-300">{bp.id}</span>
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${STATUS_STYLES[bp.status]}`}
                      >
                        {bp.status}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                          bp.qualification.grade === 'Hot'
                            ? 'bg-amber-500/15 text-amber-300'
                            : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        {bp.qualification.grade === 'Hot' && <Flame className="h-3 w-3" />}
                        Score {bp.qualification.score}
                      </span>
                    </div>

                    <h2 className="mt-1.5 font-display text-base font-semibold text-white">
                      {bp.lead.fullName}
                      {bp.lead.company && (
                        <span className="font-normal text-slate-400"> · {bp.lead.company}</span>
                      )}
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {bp.estimate.pillar.name} · {bp.lead.industry} · Submitted{' '}
                      {formatDate(bp.createdAt)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <div className="text-right">
                      <div className="font-mono text-sm font-semibold text-white">
                        {formatRange(bp.estimate, currency)}
                      </div>
                      <div className="font-mono text-[10px] text-slate-400">
                        {bp.estimate.estimatedWeeks}w · {bp.estimate.selectedModules.length} modules
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setExpandedId(expanded ? null : bp.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-200 hover:border-cyan-400/50"
                      aria-expanded={expanded}
                    >
                      <span>{expanded ? 'Hide' : 'Inspect'}</span>
                      {expanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {expanded && (
                  <div className="border-t border-slate-800/80 bg-slate-950/50 p-4 sm:p-5">
                    <div className="grid gap-5 lg:grid-cols-12">
                      <div className="space-y-3 lg:col-span-7">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                            Client Brief
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-slate-300">
                            {bp.lead.message || 'No additional notes provided.'}
                          </p>
                          <p className="mt-1 font-mono text-[11px] text-slate-400">
                            Contact: {bp.lead.email}
                          </p>
                        </div>

                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                            Suggested Stack
                          </p>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {bp.estimate.recommendedStack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded border border-slate-800 bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                            Qualification Signals
                          </p>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {bp.qualification.factors.map((f) => (
                              <span
                                key={f}
                                className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] text-emerald-200"
                              >
                                {f}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3 lg:col-span-5">
                        <div>
                          <label
                            htmlFor={`status-${bp.id}`}
                            className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400"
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
                            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white focus:border-cyan-400 focus:outline-none"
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
                            className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400"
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
                            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                          />
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            disabled={savingId === bp.id}
                            onClick={() => handleSaveNote(bp)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-cyan-300 disabled:opacity-60"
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
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-200 hover:border-cyan-400/50"
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>Export .md</span>
                          </button>

                          <button
                            type="button"
                            disabled={savingId === bp.id}
                            onClick={() => handleDelete(bp)}
                            className="ml-auto inline-flex items-center gap-1 rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1.5 text-xs text-rose-300 hover:bg-rose-500/20 disabled:opacity-60"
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

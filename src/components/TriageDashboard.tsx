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
  New: 'bg-[#E8F1F1] text-[#0B555B]',
  Reviewed: 'bg-[#F6ECD4] text-[#8F6309]',
  Qualified: 'bg-[#DCFCE7] text-[#14532D]',
  'Proposal Sent': 'bg-[#E9ECEC] text-[#14191A]',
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
    <section className="animate-panel-fade mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B555B]">
            Internal Engineering Board · Live REST API
          </p>
          <h1 className="mt-1.5 font-display text-[30px] font-bold tracking-[-0.025em] text-[#14191A] sm:text-[36px]">
            Blueprint Triage Dashboard
          </h1>
          <p className="mt-1 text-[15px] text-[#5C6669]">
            Every structured submission arrives pre-scored with itemized estimates, stack tags, and
            persistent review workflow state.
          </p>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="bento-lift inline-flex items-center gap-2 rounded-full border border-[#DCE3E3] bg-white px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0B555B] hover:border-[#0B555B] disabled:opacity-60"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Pipeline</span>
        </button>
      </div>

      {feedback && (
        <div className="animate-panel-fade mt-4 rounded-[14px] bg-[#E8F1F1] px-4 py-2.5 font-mono text-[12px] font-semibold text-[#0B555B]">
          {feedback}
        </div>
      )}

      {/* Dark/Teal/Light KPI Bento Row */}
      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bento-lift rounded-[22px] border border-[#E6EBEB] bg-white p-5">
          <p className="text-[12px] font-medium text-[#5C6669]">Total Blueprints</p>
          <p className="mt-1.5 font-display text-[30px] font-bold text-[#14191A] tabular-nums">
            {metrics.total}
          </p>
          <p className="mt-1 font-mono text-[11px] text-[#8A9497]">Persisted in API store</p>
        </div>

        <div className="bento-lift rounded-[22px] bg-[#0B555B] p-5 text-white">
          <p className="text-[12px] font-medium text-white/75">Pipeline Value ({currency})</p>
          <p className="mt-1.5 font-display text-[30px] font-bold text-white tabular-nums">
            {formatMoney(
              metrics.pipelineUSD * (currency === 'INR' ? exchangeRate : 1),
              currency,
            )}
          </p>
          <p className="mt-1 font-mono text-[11px] text-white/65">Target midpoint sum</p>
        </div>

        <div className="bento-lift rounded-[22px] border border-[#E6EBEB] bg-white p-5">
          <p className="text-[12px] font-medium text-[#5C6669]">Avg Lead Score</p>
          <p className="mt-1.5 font-display text-[30px] font-bold text-[#14191A] tabular-nums">
            {metrics.avgScore}/100
          </p>
          <p className="mt-1 font-mono text-[11px] text-[#8A9497]">Auto-qualified on submit</p>
        </div>

        <div className="bento-lift rounded-[22px] bg-[#14191A] p-5 text-white">
          <p className="text-[12px] font-medium text-[#9EA8AB]">Hot Leads (75+)</p>
          <p className="mt-1.5 font-display text-[30px] font-bold text-[#7AC7CF] tabular-nums">
            {metrics.hotCount}
          </p>
          <p className="mt-1 font-mono text-[11px] text-[#7A8487]">Ready for architect call</p>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[240px] flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A9497]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by ID, client, company, track, or industry..."
            className="w-full rounded-full border border-[#DCE3E3] bg-white py-2.5 pl-11 pr-4 text-[14px] text-[#14191A] placeholder:text-[#8A9497] focus:border-[#0B555B] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by status">
          {['ALL', ...STATUS_OPTIONS].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-full border px-3.5 py-2 text-[12px] font-semibold transition-all duration-200 ${
                statusFilter === status
                  ? 'border-[#0B555B] bg-[#0B555B] text-white'
                  : 'border-[#DCE3E3] bg-white text-[#5C6669] hover:border-[#0B555B]/40 hover:text-[#14191A]'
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
          <div className="rounded-[22px] border border-[#E6EBEB] bg-white p-10 text-center text-[14px] text-[#5C6669]">
            No blueprints match your current filter. Submit a new scope from the Scope Builder.
          </div>
        ) : (
          filtered.map((bp) => {
            const expanded = expandedId === bp.id;
            const draft = noteDrafts[bp.id] ?? bp.internalNote;
            const isHot = bp.qualification.grade === 'Hot';
            return (
              <article
                key={bp.id}
                className="overflow-hidden rounded-[22px] border border-[#E6EBEB] bg-white transition-shadow duration-200 hover:shadow-[0_10px_28px_rgba(20,25,26,0.05)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5">
                  <div className="min-w-[240px] flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[12px] font-semibold text-[#0B555B] tabular-nums">
                        {bp.id}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${STATUS_STYLES[bp.status]}`}
                      >
                        {bp.status}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${
                          isHot ? 'bg-[#F6ECD4] text-[#8F6309]' : 'bg-[#F3F5F5] text-[#5C6669]'
                        }`}
                      >
                        Score {bp.qualification.score} ({bp.qualification.grade})
                      </span>
                    </div>

                    <h2 className="mt-1.5 font-display text-[17px] font-bold text-[#14191A]">
                      {bp.lead.fullName}
                      {bp.lead.company && (
                        <span className="font-medium text-[#5C6669]"> · {bp.lead.company}</span>
                      )}
                    </h2>
                    <p className="mt-0.5 text-[13px] text-[#5C6669]">
                      {bp.estimate.pillar.name} · {bp.lead.industry} ·{' '}
                      <span className="font-mono text-[12px] tabular-nums">
                        {formatDate(bp.createdAt)}
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <div className="text-right">
                      <div className="font-display text-[16px] font-bold text-[#14191A] tabular-nums">
                        {formatRange(bp.estimate, currency)}
                      </div>
                      <div className="font-mono text-[11px] text-[#7A8487] tabular-nums">
                        {bp.estimate.estimatedWeeks}w · {bp.estimate.selectedModules.length} modules
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setExpandedId(expanded ? null : bp.id)}
                      className={`inline-flex items-center gap-1 rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                        expanded
                          ? 'border-[#0B555B] bg-[#0B555B] text-white'
                          : 'border-[#DCE3E3] bg-[#F7F9F9] text-[#14191A] hover:border-[#0B555B]'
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
                  <div className="animate-panel-fade border-t border-[#E6EBEB] bg-[#F4F6F6] px-5 py-5 sm:px-6">
                    <div className="grid gap-6 lg:grid-cols-12">
                      <div className="space-y-4 lg:col-span-7">
                        <div>
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5C6669]">
                            Client Brief
                          </p>
                          <p className="mt-1 text-[14px] leading-[1.6] text-[#14191A]">
                            {bp.lead.message || 'No additional notes provided.'}
                          </p>
                          <p className="mt-1 font-mono text-[12px] text-[#0B555B]">
                            Contact: {bp.lead.email}
                          </p>
                        </div>

                        <div>
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5C6669]">
                            Suggested Stack
                          </p>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {bp.estimate.recommendedStack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-full border border-[#DCE3E3] bg-white px-2.5 py-0.5 font-mono text-[11px] text-[#14191A]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5C6669]">
                            Qualification Signals
                          </p>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {bp.qualification.factors.map((f) => (
                              <span
                                key={f}
                                className="rounded-full bg-[#E8F1F1] px-2.5 py-0.5 text-[12px] font-medium text-[#0B555B]"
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
                            className="block font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5C6669]"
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
                            className="mt-1.5 w-full rounded-[12px] border border-[#DCE3E3] bg-white px-3.5 py-2 text-[13px] font-medium text-[#14191A] focus:border-[#0B555B] focus:outline-none"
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
                            className="block font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5C6669]"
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
                            className="mt-1.5 w-full rounded-[12px] border border-[#DCE3E3] bg-white px-3.5 py-2 text-[13px] text-[#14191A] placeholder:text-[#8A9497] focus:border-[#0B555B] focus:outline-none"
                          />
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-0.5">
                          <button
                            type="button"
                            disabled={savingId === bp.id}
                            onClick={() => handleSaveNote(bp)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#0B555B] px-3.5 py-1.5 text-[12px] font-semibold text-white hover:bg-[#073D42] disabled:opacity-60"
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
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE3E3] bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#14191A] hover:border-[#0B555B]"
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>Export .md</span>
                          </button>

                          <button
                            type="button"
                            disabled={savingId === bp.id}
                            onClick={() => handleDelete(bp)}
                            className="ml-auto inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-[12px] font-medium text-rose-700 hover:bg-rose-100 disabled:opacity-60"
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

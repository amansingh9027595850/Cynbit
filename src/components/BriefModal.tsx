import {
  CheckCircle2,
  Download,
  FileJson,
  LayoutDashboard,
  Loader2,
  Printer,
  Send,
  X,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { api } from '../lib/api';
import { buildBlueprintMarkdown, downloadTextFile, formatRange } from '../lib/format';
import type { BlueprintRecord, CurrencyCode, EstimateResult, ScopeInput } from '../types';

interface BriefModalProps {
  open: boolean;
  onClose: () => void;
  industries: string[];
  scope: ScopeInput;
  estimate: EstimateResult;
  currency: CurrencyCode;
  onSubmitted: (record: BlueprintRecord) => void;
  onOpenTriage: () => void;
}

export function BriefModal({
  open,
  onClose,
  industries,
  scope,
  estimate,
  currency,
  onSubmitted,
  onOpenTriage,
}: BriefModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [industry, setIndustry] = useState(industries[0] ?? 'SaaS & Technology');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdRecord, setCreatedRecord] = useState<BlueprintRecord | null>(null);

  if (!open) return null;

  const handleClose = () => {
    setError(null);
    setCreatedRecord(null);
    onClose();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const record = await api.submitBlueprint({
        currencyPreference: currency,
        scope,
        lead: { fullName, email, company, industry, message },
      });
      setCreatedRecord(record);
      onSubmitted(record);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit blueprint');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownloadMarkdown = () => {
    if (!createdRecord) return;
    const md = buildBlueprintMarkdown(createdRecord.estimate, currency, createdRecord);
    downloadTextFile(`${createdRecord.id.toLowerCase()}-brief.md`, md);
  };

  const handleDownloadJson = () => {
    if (!createdRecord) return;
    downloadTextFile(
      `${createdRecord.id.toLowerCase()}-brief.json`,
      JSON.stringify(createdRecord, null, 2),
      'application/json;charset=utf-8',
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="brief-modal-title"
    >
      <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0b101d] p-6 shadow-2xl">
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {!createdRecord ? (
          <>
            <span className="font-mono text-[11px] uppercase tracking-widest text-cyan-300">
              Submit Structured Blueprint
            </span>
            <h2 id="brief-modal-title" className="mt-1 font-display text-xl font-bold text-white">
              Lock in your scope &amp; notify Cynbit
            </h2>
            <p className="mt-1.5 text-xs text-slate-400">
              Your selected track ({estimate.pillar.shortName}), {estimate.selectedModules.length}{' '}
              module(s), and estimate ({formatRange(estimate, currency)}) are automatically attached.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="lead-name" className="block text-xs font-medium text-slate-300">
                    Full Name *
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    required
                    minLength={2}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Priya Sharma"
                    className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  />
                </div>
                <div>
                  <label htmlFor="lead-email" className="block text-xs font-medium text-slate-300">
                    Work Email *
                  </label>
                  <input
                    id="lead-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="priya@company.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="lead-company" className="block text-xs font-medium text-slate-300">
                    Company / Organization
                  </label>
                  <input
                    id="lead-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Systems"
                    className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  />
                </div>
                <div>
                  <label htmlFor="lead-industry" className="block text-xs font-medium text-slate-300">
                    Industry *
                  </label>
                  <select
                    id="lead-industry"
                    required
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  >
                    {industries.map((ind) => (
                      <option key={ind} value={ind}>
                        {ind}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="lead-message" className="block text-xs font-medium text-slate-300">
                  Key Goal or Technical Bottleneck
                </label>
                <textarea
                  id="lead-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe the core workflow, target users, or integration constraints..."
                  className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                />
              </div>

              {error && (
                <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200">
                  {error}
                </div>
              )}

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-xl border border-slate-700 px-4 py-2.5 text-xs font-medium text-slate-300 transition hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:opacity-60"
                >
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  <span>{submitting ? 'Saving Blueprint...' : 'Submit Blueprint'}</span>
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="space-y-5">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-emerald-500/15 p-2.5 text-emerald-300">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div>
                <h2 id="brief-modal-title" className="font-display text-xl font-bold text-white">
                  Blueprint Saved &amp; Routed
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Persisted to the backend triage store with standard 24-hour engineering response SLA.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
              <div>
                <p className="text-[11px] text-slate-400">Tracking ID</p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-cyan-300">
                  {createdRecord.id}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Automated Lead Score</p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-white">
                  {createdRecord.qualification.score}/100 ({createdRecord.qualification.grade})
                </p>
              </div>
            </div>

            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Qualification Signals Detected
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {createdRecord.qualification.factors.map((factor) => (
                  <span
                    key={factor}
                    className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] text-emerald-200"
                  >
                    {factor}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleDownloadMarkdown}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/50"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Markdown (.md)</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadJson}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/50"
              >
                <FileJson className="h-3.5 w-3.5" />
                <span>JSON Payload</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/50"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print Summary</span>
              </button>
            </div>

            <div className="flex items-center justify-end gap-2.5 border-t border-slate-800 pt-4">
              <button
                type="button"
                onClick={handleClose}
                className="rounded-xl border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
              >
                Done
              </button>
              <button
                type="button"
                onClick={() => {
                  handleClose();
                  onOpenTriage();
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-violet-400 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-violet-300"
              >
                <LayoutDashboard className="h-3.5 w-3.5" />
                <span>View in Engineering Triage</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

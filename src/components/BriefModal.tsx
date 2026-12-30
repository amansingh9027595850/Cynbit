import {
  CheckCircle2,
  ClipboardList,
  Download,
  FileJson,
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="brief-modal-title"
    >
      <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[6px] border border-[#78716C] bg-[#FFFFFF]">
        <div className="flex items-center justify-between border-b border-[#D6D3CD] bg-[#F3F1ED] px-6 py-3.5">
          <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#00288E]">
            {createdRecord ? 'Blueprint Confirmed' : 'Submit Structured Blueprint'}
          </span>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-[4px] p-1 text-[#57534E] hover:bg-[#ECE9E3] hover:text-[#1C1917]"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          {!createdRecord ? (
            <>
              <h2
                id="brief-modal-title"
                className="font-display text-[22px] font-semibold text-[#1C1917]"
              >
                Attach client context &amp; route to engineering
              </h2>
              <p className="mt-1.5 text-[13px] text-[#57534E]">
                Includes <span className="font-medium text-[#1C1917]">{estimate.pillar.shortName}</span>,{' '}
                {estimate.selectedModules.length} module(s), and{' '}
                <span className="font-mono font-medium text-[#1C1917] tabular-nums">
                  {formatRange(estimate, currency)}
                </span>
                .
              </p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="lead-name" className="block text-[12px] font-medium text-[#1C1917]">
                      Full Name *
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      required
                      minLength={2}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Priya Sharma"
                      className="mt-1.5 w-full rounded-[4px] border border-[#D6D3CD] bg-[#F9F8F6] px-3 py-2 text-[14px] text-[#1C1917] placeholder:text-[#78716C] focus:border-[#00288E] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="lead-email" className="block text-[12px] font-medium text-[#1C1917]">
                      Work Email *
                    </label>
                    <input
                      id="lead-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="priya@company.com"
                      className="mt-1.5 w-full rounded-[4px] border border-[#D6D3CD] bg-[#F9F8F6] px-3 py-2 text-[14px] text-[#1C1917] placeholder:text-[#78716C] focus:border-[#00288E] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="lead-company" className="block text-[12px] font-medium text-[#1C1917]">
                      Company / Organization
                    </label>
                    <input
                      id="lead-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Acme Systems"
                      className="mt-1.5 w-full rounded-[4px] border border-[#D6D3CD] bg-[#F9F8F6] px-3 py-2 text-[14px] text-[#1C1917] placeholder:text-[#78716C] focus:border-[#00288E] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="lead-industry" className="block text-[12px] font-medium text-[#1C1917]">
                      Industry *
                    </label>
                    <select
                      id="lead-industry"
                      required
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      className="mt-1.5 w-full rounded-[4px] border border-[#D6D3CD] bg-[#F9F8F6] px-3 py-2 text-[14px] text-[#1C1917] focus:border-[#00288E] focus:bg-white focus:outline-none"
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
                  <label htmlFor="lead-message" className="block text-[12px] font-medium text-[#1C1917]">
                    Key Goal or Technical Bottleneck
                  </label>
                  <textarea
                    id="lead-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe the core workflow, target users, or integration constraints..."
                    className="mt-1.5 w-full rounded-[4px] border border-[#D6D3CD] bg-[#F9F8F6] px-3 py-2 text-[14px] text-[#1C1917] placeholder:text-[#78716C] focus:border-[#00288E] focus:bg-white focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="rounded-[4px] border border-[#BA1A1A]/30 bg-[#FFDAD6] px-3 py-2 text-[13px] text-[#93000A]">
                    {error}
                  </div>
                )}

                <div className="flex items-center justify-end gap-2.5 border-t border-[#ECE9E3] pt-4">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="rounded-[4px] border border-[#D6D3CD] bg-white px-4 py-2 text-[13px] font-medium text-[#57534E] hover:border-[#78716C] hover:text-[#1C1917]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="mech-transition inline-flex items-center gap-2 rounded-[4px] bg-[#00288E] px-5 py-2 text-[13px] font-medium text-white hover:bg-[#1E40AF] disabled:opacity-60"
                  >
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                    <span>{submitting ? 'Saving...' : 'Submit Blueprint'}</span>
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <span className="rounded-[4px] bg-[#DCFCE7] p-2 text-[#15803D]">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <div>
                  <h2
                    id="brief-modal-title"
                    className="font-display text-[20px] font-semibold text-[#1C1917]"
                  >
                    Blueprint saved to engineering triage
                  </h2>
                  <p className="mt-0.5 text-[13px] text-[#57534E]">
                    Standard 24-hour architecture review SLA via opportunities@cynbit.in.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 divide-x divide-[#D6D3CD] rounded-[4px] border border-[#D6D3CD] bg-[#F3F1ED]">
                <div className="p-3.5">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#57534E]">
                    Tracking ID
                  </p>
                  <p className="mt-1 font-mono text-[15px] font-semibold text-[#00288E] tabular-nums">
                    {createdRecord.id}
                  </p>
                </div>
                <div className="p-3.5">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#57534E]">
                    Lead Score
                  </p>
                  <p className="mt-1 font-mono text-[15px] font-semibold text-[#1C1917] tabular-nums">
                    {createdRecord.qualification.score}/100 ({createdRecord.qualification.grade})
                  </p>
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#57534E]">
                  Qualification Signals
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {createdRecord.qualification.factors.map((factor) => (
                    <span
                      key={factor}
                      className="rounded-[4px] border border-[#15803D]/25 bg-[#DCFCE7] px-2 py-0.5 text-[12px] text-[#14532D]"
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
                  className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#78716C] bg-white px-3 py-1.5 text-[12px] font-medium text-[#1C1917] hover:border-[#1C1917]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Markdown (.md)</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadJson}
                  className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#78716C] bg-white px-3 py-1.5 text-[12px] font-medium text-[#1C1917] hover:border-[#1C1917]"
                >
                  <FileJson className="h-3.5 w-3.5" />
                  <span>JSON Payload</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#78716C] bg-white px-3 py-1.5 text-[12px] font-medium text-[#1C1917] hover:border-[#1C1917]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print Summary</span>
                </button>
              </div>

              <div className="flex items-center justify-end gap-2.5 border-t border-[#ECE9E3] pt-4">
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-[4px] border border-[#D6D3CD] bg-white px-4 py-2 text-[13px] font-medium text-[#57534E] hover:text-[#1C1917]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    onOpenTriage();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#00288E] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#1E40AF]"
                >
                  <ClipboardList className="h-4 w-4" />
                  <span>Inspect in Triage</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

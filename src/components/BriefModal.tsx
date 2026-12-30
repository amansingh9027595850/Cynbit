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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14191A]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="brief-modal-title"
    >
      <div className="animate-modal-pop relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[24px] bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E6EBEB] bg-[#F4F6F6] px-6 py-4">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0B555B]">
            {createdRecord ? 'Blueprint Confirmed' : 'Submit Structured Blueprint'}
          </span>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-full p-1.5 text-[#5C6669] hover:bg-white hover:text-[#14191A]"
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
                className="font-display text-[22px] font-bold text-[#14191A]"
              >
                Attach client context &amp; notify Cynbit
              </h2>
              <p className="mt-1.5 text-[13px] text-[#5C6669]">
                Includes <span className="font-semibold text-[#14191A]">{estimate.pillar.shortName}</span>,{' '}
                {estimate.selectedModules.length} module(s), and{' '}
                <span className="font-mono font-semibold text-[#0B555B] tabular-nums">
                  {formatRange(estimate, currency)}
                </span>
                .
              </p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="lead-name" className="block text-[12px] font-semibold text-[#14191A]">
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
                      className="mt-1.5 w-full rounded-[12px] border border-[#DCE3E3] bg-[#F7F9F9] px-3.5 py-2.5 text-[14px] text-[#14191A] placeholder:text-[#8A9497] focus:border-[#0B555B] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="lead-email" className="block text-[12px] font-semibold text-[#14191A]">
                      Work Email *
                    </label>
                    <input
                      id="lead-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="priya@company.com"
                      className="mt-1.5 w-full rounded-[12px] border border-[#DCE3E3] bg-[#F7F9F9] px-3.5 py-2.5 text-[14px] text-[#14191A] placeholder:text-[#8A9497] focus:border-[#0B555B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="lead-company" className="block text-[12px] font-semibold text-[#14191A]">
                      Company / Organization
                    </label>
                    <input
                      id="lead-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Acme Systems"
                      className="mt-1.5 w-full rounded-[12px] border border-[#DCE3E3] bg-[#F7F9F9] px-3.5 py-2.5 text-[14px] text-[#14191A] placeholder:text-[#8A9497] focus:border-[#0B555B] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="lead-industry" className="block text-[12px] font-semibold text-[#14191A]">
                      Industry *
                    </label>
                    <select
                      id="lead-industry"
                      required
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      className="mt-1.5 w-full rounded-[12px] border border-[#DCE3E3] bg-[#F7F9F9] px-3.5 py-2.5 text-[14px] text-[#14191A] focus:border-[#0B555B] focus:bg-white focus:outline-none"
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
                  <label htmlFor="lead-message" className="block text-[12px] font-semibold text-[#14191A]">
                    Key Goal or Technical Bottleneck
                  </label>
                  <textarea
                    id="lead-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe the core workflow, target users, or integration constraints..."
                    className="mt-1.5 w-full rounded-[12px] border border-[#DCE3E3] bg-[#F7F9F9] px-3.5 py-2.5 text-[14px] text-[#14191A] placeholder:text-[#8A9497] focus:border-[#0B555B] focus:bg-white focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="rounded-[12px] border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[13px] text-rose-800">
                    {error}
                  </div>
                )}

                <div className="flex items-center justify-end gap-2.5 border-t border-[#EEF1F1] pt-4">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="rounded-full border border-[#DCE3E3] px-4 py-2 text-[13px] font-medium text-[#5C6669] hover:text-[#14191A]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0B555B] px-5 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-[#073D42] disabled:opacity-60"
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
                <span className="rounded-full bg-[#E8F1F1] p-2.5 text-[#0B555B]">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <div>
                  <h2
                    id="brief-modal-title"
                    className="font-display text-[20px] font-bold text-[#14191A]"
                  >
                    Blueprint saved to engineering triage
                  </h2>
                  <p className="mt-0.5 text-[13px] text-[#5C6669]">
                    Standard 24-hour architecture review SLA via opportunities@cynbit.in.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-[16px] bg-[#F4F6F6] p-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#5C6669]">
                    Tracking ID
                  </p>
                  <p className="mt-1 font-mono text-[15px] font-semibold text-[#0B555B] tabular-nums">
                    {createdRecord.id}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#5C6669]">
                    Lead Score
                  </p>
                  <p className="mt-1 font-mono text-[15px] font-semibold text-[#14191A] tabular-nums">
                    {createdRecord.qualification.score}/100 ({createdRecord.qualification.grade})
                  </p>
                </div>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#5C6669]">
                  Qualification Signals
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {createdRecord.qualification.factors.map((factor) => (
                    <span
                      key={factor}
                      className="rounded-full bg-[#E8F1F1] px-2.5 py-0.5 text-[12px] font-medium text-[#0B555B]"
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
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE3E3] bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#14191A] hover:border-[#0B555B]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Markdown (.md)</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadJson}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE3E3] bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#14191A] hover:border-[#0B555B]"
                >
                  <FileJson className="h-3.5 w-3.5" />
                  <span>JSON Payload</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE3E3] bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#14191A] hover:border-[#0B555B]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print Summary</span>
                </button>
              </div>

              <div className="flex items-center justify-end gap-2.5 border-t border-[#EEF1F1] pt-4">
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-full border border-[#DCE3E3] px-4 py-2 text-[13px] font-medium text-[#5C6669] hover:text-[#14191A]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    onOpenTriage();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0B555B] px-4 py-2 text-[13px] font-bold text-white hover:bg-[#073D42]"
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

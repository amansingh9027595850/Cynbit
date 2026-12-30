import { ArrowDownRight } from 'lucide-react';

interface HeroProps {
  onJumpToBuilder: () => void;
  onOpenTriage: () => void;
}

export function Hero({ onJumpToBuilder, onOpenTriage }: HeroProps) {
  return (
    <section className="no-print border-b border-[#D6D3CD] bg-[#F3F1ED] drafting-grid">
      <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-10 lg:py-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[12px] text-[#57534E]">
              <span className="inline-block h-2 w-2 rounded-full bg-[#00288E]" aria-hidden="true" />
              <span className="font-medium text-[#00288E]">SPECIFICATION ENGINE v1.0</span>
              <span className="text-[#D6D3CD]">|</span>
              <span>cynbit.in · Jaipur, IN</span>
            </div>

            <h1 className="mt-3 font-display text-[30px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#1C1917] sm:text-[40px]">
              Turn vague inquiries into scoped engineering blueprints.
            </h1>

            <p className="mt-3 max-w-2xl text-[15px] leading-[1.55] text-[#57534E]">
              Replace blank contact forms with an honest USD/INR investment range, sprint delivery
              roadmap, recommended stack, and Cynbit ecosystem synergy match—computed server-side
              and routed straight to engineering triage.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onJumpToBuilder}
              className="mech-transition inline-flex items-center gap-1.5 rounded-[4px] bg-[#00288E] px-4 py-2.5 text-[14px] font-medium text-white hover:bg-[#1E40AF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00288E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F1ED]"
            >
              <span>Configure Scope</span>
              <ArrowDownRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onOpenTriage}
              className="mech-transition inline-flex items-center gap-1.5 rounded-[4px] border border-[#78716C] bg-white px-4 py-2.5 text-[14px] font-medium text-[#1C1917] hover:border-[#1C1917] hover:bg-[#F9F8F6]"
            >
              <span>View Triage Ledger</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

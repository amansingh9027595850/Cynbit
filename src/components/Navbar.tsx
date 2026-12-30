import { ClipboardList, Compass } from 'lucide-react';
import type { CurrencyCode } from '../types';

export type ActiveView = 'scoper' | 'triage';

interface NavbarProps {
  activeView: ActiveView;
  onChangeView: (view: ActiveView) => void;
  currency: CurrencyCode;
  onChangeCurrency: (currency: CurrencyCode) => void;
  blueprintCount: number;
}

export function Navbar({
  activeView,
  onChangeView,
  currency,
  onChangeCurrency,
  blueprintCount,
}: NavbarProps) {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#D6D3CD] bg-[#F9F8F6]/95">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onChangeView('scoper')}
          className="flex items-center gap-2.5 py-3.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00288E] rounded-sm"
          aria-label="Cynbit Blueprint Engine Home"
        >
          <span
            className="flex h-7 w-7 items-center justify-center rounded-[4px] bg-[#00288E] font-mono text-xs font-semibold text-white"
            aria-hidden="true"
          >
            CB
          </span>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-[15px] font-bold tracking-tight text-[#1C1917]">
              CYNBIT
            </span>
            <span className="rounded-[4px] border border-[#D6D3CD] bg-[#F3F1ED] px-1.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[#57534E]">
              Blueprint
            </span>
          </div>
        </button>

        {/* Horizontal Tabs */}
        <nav className="flex items-stretch gap-1" aria-label="Primary view">
          <button
            type="button"
            onClick={() => onChangeView('scoper')}
            className={`mech-transition flex items-center gap-1.5 border-b-2 px-3 py-4 text-[13px] font-medium sm:px-4 sm:text-[14px] ${
              activeView === 'scoper'
                ? 'border-[#00288E] text-[#00288E]'
                : 'border-transparent text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            <Compass className="h-4 w-4" />
            <span>Scope Builder</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeView('triage')}
            className={`mech-transition flex items-center gap-1.5 border-b-2 px-3 py-4 text-[13px] font-medium sm:px-4 sm:text-[14px] ${
              activeView === 'triage'
                ? 'border-[#00288E] text-[#00288E]'
                : 'border-transparent text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            <ClipboardList className="h-4 w-4" />
            <span>Engineering Triage</span>
            <span
              className={`ml-0.5 rounded-[4px] px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${
                activeView === 'triage'
                  ? 'bg-[#EFF4FF] text-[#00288E]'
                  : 'bg-[#ECE9E3] text-[#1C1917]'
              }`}
            >
              {blueprintCount}
            </span>
          </button>
        </nav>

        {/* Currency Switch */}
        <div
          className="inline-flex items-center rounded-[4px] border border-[#D6D3CD] bg-[#ECE9E3] p-0.5 font-mono text-[12px]"
          role="group"
          aria-label="Currency selector"
        >
          {(['USD', 'INR'] as const).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => onChangeCurrency(code)}
              className={`mech-transition rounded-[3px] px-2.5 py-1 tabular-nums ${
                currency === code
                  ? 'bg-white font-semibold text-[#1C1917] ring-1 ring-[#D6D3CD]'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {code}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}

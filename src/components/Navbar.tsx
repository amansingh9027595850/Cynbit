import { Activity, Layers, LayoutDashboard } from 'lucide-react';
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
    <header className="no-print sticky top-0 z-40 border-b border-slate-800/80 bg-[#07090f]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onChangeView('scoper')}
          className="group flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
          aria-label="Cynbit Blueprint Engine Home"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-500/40 bg-cyan-500/10 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.16)]">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 font-display text-base font-bold tracking-tight text-white">
              <span>CYNBIT</span>
              <span className="rounded border border-cyan-500/30 bg-cyan-500/10 px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-cyan-300">
                Blueprint
              </span>
            </div>
            <p className="hidden text-[11px] text-slate-400 sm:block">
              Scope &amp; Architecture Intelligence Engine
            </p>
          </div>
        </button>

        <nav className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/70 p-1" aria-label="Primary view">
          <button
            type="button"
            onClick={() => onChangeView('scoper')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition sm:text-sm ${
              activeView === 'scoper'
                ? 'bg-cyan-500/15 text-cyan-200 ring-1 ring-cyan-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Activity className="h-4 w-4" />
            <span>Scope Builder</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeView('triage')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition sm:text-sm ${
              activeView === 'triage'
                ? 'bg-violet-500/15 text-violet-200 ring-1 ring-violet-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <LayoutDashboard className="h-4 w-4" />
            <span>Engineering Triage</span>
            <span className="ml-0.5 rounded-full bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-200">
              {blueprintCount}
            </span>
          </button>
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="flex items-center rounded-lg border border-slate-800 bg-slate-900/70 p-0.5 font-mono text-xs"
            role="group"
            aria-label="Currency selector"
          >
            {(['USD', 'INR'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onChangeCurrency(code)}
                className={`rounded-md px-2.5 py-1 transition ${
                  currency === code
                    ? 'bg-slate-100 font-semibold text-slate-950'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

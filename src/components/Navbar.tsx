import { useEffect, useState } from 'react';
import type { CurrencyCode } from '../types';
import { CynbitLogo } from './MotionPrimitives';

export type ActiveView = 'scoper' | 'triage';

interface NavbarProps {
  activeView: ActiveView;
  onChangeView: (view: ActiveView) => void;
  currency: CurrencyCode;
  onChangeCurrency: (currency: CurrencyCode) => void;
  blueprintCount: number;
  onJumpToSection: (sectionId: string) => void;
}

export function Navbar({
  activeView,
  onChangeView,
  currency,
  onChangeCurrency,
  blueprintCount,
  onJumpToSection,
}: NavbarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(top > 12);
      setScrollProgress(docHeight > 0 ? Math.min(100, (top / docHeight) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`no-print sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-white/92 backdrop-blur-md border-b border-[#E1E6E6]'
          : 'bg-[#F4F6F6]/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Cynbit Infinity Logo */}
        <button
          type="button"
          onClick={() => {
            onChangeView('scoper');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="shrink-0 transition-transform duration-200 hover:scale-[1.03] focus:outline-none"
          aria-label="Cynbit Technologies Home"
        >
          <CynbitLogo />
        </button>

        {/* Center Navigation */}
        <nav
          className="hidden items-center gap-6 text-[12px] font-semibold uppercase tracking-[0.09em] text-[#394245] lg:flex"
          aria-label="Primary navigation"
        >
          <button
            type="button"
            onClick={() => onJumpToSection('infrastructure')}
            className="transition-colors hover:text-[#0B555B]"
          >
            Company
          </button>
          <button
            type="button"
            onClick={() => onJumpToSection('domains')}
            className="transition-colors hover:text-[#0B555B]"
          >
            Expertise
          </button>
          <button
            type="button"
            onClick={() => onJumpToSection('impact')}
            className="transition-colors hover:text-[#0B555B]"
          >
            BitElevate
          </button>
          <button
            type="button"
            onClick={() => {
              onChangeView('scoper');
              window.setTimeout(() => onJumpToSection('scope-builder'), 50);
            }}
            className={`transition-colors ${
              activeView === 'scoper' ? 'text-[#0B555B]' : 'hover:text-[#0B555B]'
            }`}
          >
            Scope Builder
          </button>
          <button
            type="button"
            onClick={() => onChangeView('triage')}
            className={`inline-flex items-center gap-1.5 transition-colors ${
              activeView === 'triage' ? 'text-[#0B555B]' : 'hover:text-[#0B555B]'
            }`}
          >
            <span>Triage</span>
            <span className="rounded-full bg-[#E8F1F1] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0B555B] tabular-nums">
              {blueprintCount}
            </span>
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {/* Mobile Triage Toggle */}
          <button
            type="button"
            onClick={() => onChangeView(activeView === 'scoper' ? 'triage' : 'scoper')}
            className="rounded-full border border-[#D4DCDC] bg-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#0B555B] lg:hidden"
          >
            {activeView === 'scoper' ? `Triage (${blueprintCount})` : 'Scope'}
          </button>

          {/* Currency Pill */}
          <div
            className="inline-flex items-center rounded-full border border-[#D4DCDC] bg-white p-0.5 font-mono text-[11px]"
            role="group"
            aria-label="Currency selector"
          >
            {(['USD', 'INR'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onChangeCurrency(code)}
                className={`rounded-full px-2.5 py-1 transition-all duration-200 tabular-nums ${
                  currency === code
                    ? 'bg-[#0B555B] font-semibold text-white'
                    : 'text-[#5C6669] hover:text-[#14191A]'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              onChangeView('scoper');
              window.setTimeout(() => onJumpToSection('scope-builder'), 50);
            }}
            className="hidden rounded-full bg-[#0B555B] px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.08em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#073D42] sm:inline-flex"
          >
            Join Us
          </button>
        </div>
      </div>

      {/* Live Scroll Progress Bar */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-[#0B555B] via-[#2E8B93] to-[#8F6309] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
}

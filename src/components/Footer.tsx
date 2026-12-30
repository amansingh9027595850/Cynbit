export function Footer() {
  return (
    <footer className="no-print mt-16 border-t border-slate-800/80 bg-[#05070c]">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-white">
            Cynbit Blueprint &amp; Scope Intelligence Engine
          </p>
          <p className="mt-1">
            Prototype improvement built for{' '}
            <a
              href="https://www.cynbit.in/"
              target="_blank"
              rel="noreferrer"
              className="text-cyan-300 hover:underline"
            >
              cynbit.in
            </a>{' '}
            · 32/115 Pratap Nagar, Jaipur, Rajasthan 302033
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
          <a href="mailto:opportunities@cynbit.in" className="hover:text-cyan-300">
            opportunities@cynbit.in
          </a>
          <span className="text-slate-600">|</span>
          <span>React 19 · TypeScript · Express 5</span>
        </div>
      </div>
    </footer>
  );
}

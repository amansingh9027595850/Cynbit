import { ArrowDownRight, Cpu, ShieldCheck, Sparkles, Timer } from 'lucide-react';

interface HeroProps {
  onJumpToBuilder: () => void;
  onOpenTriage: () => void;
}

export function Hero({ onJumpToBuilder, onOpenTriage }: HeroProps) {
  return (
    <section className="no-print relative overflow-hidden border-b border-slate-800/70 blueprint-grid">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-200">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Conversion &amp; Architecture Upgrade Prototype for cynbit.in</span>
            </div>

            <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl lg:leading-[1.1]">
              Turn vague inquiries into{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-300 bg-clip-text text-transparent">
                scoped engineering blueprints
              </span>
              .
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Instead of forcing visitors into a blank &ldquo;Project Message&rdquo; box, Cynbit&rsquo;s
              interactive Blueprint Engine scopes requirements in real time, generates transparent
              USD/INR estimates, recommends the right architecture &amp; product synergies (Revio,
              TenantEase, Studio), and routes qualified leads straight to the engineering triage board.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onJumpToBuilder}
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.28)] transition hover:bg-cyan-300"
              >
                <span>Build a Project Scope</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenTriage}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-violet-400/50 hover:text-white"
              >
                <span>Inspect Engineering Triage</span>
              </button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
            {[
              {
                icon: Timer,
                title: 'Instant Cost & Timeline',
                desc: 'Dynamic USD/INR ranges calculated server-side from real scope inputs.',
              },
              {
                icon: Cpu,
                title: 'Product Synergy Matching',
                desc: 'Auto-pairs client scopes with Revio, TenantEase, Studio, or BitElevate.',
              },
              {
                icon: ShieldCheck,
                title: 'Scored Triage Pipeline',
                desc: 'Structured REST persistence with automated 0–100 lead qualification scoring.',
              },
            ].map((card) => (
              <div key={card.title} className="glass-panel rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 rounded-lg bg-slate-800/90 p-2 text-cyan-300">
                    <card.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="font-display text-sm font-semibold text-white">{card.title}</h2>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">{card.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

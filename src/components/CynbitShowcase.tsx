import {
  Archive,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Cloud,
  Code2,
  HeartHandshake,
  Megaphone,
  Settings2,
  Sparkles,
} from 'lucide-react';
import type { ServicePillarId } from '../types';
import { AnimatedCounter, Reveal } from './MotionPrimitives';

interface CynbitShowcaseProps {
  onPickTrackAndScroll: (pillarId: ServicePillarId) => void;
  onJumpToBuilder: () => void;
}

const INFRA_CARDS: Array<{
  pillarId: ServicePillarId;
  title: string;
  subtitle: string;
  colorClass: string;
}> = [
  {
    pillarId: 'ai-agents',
    title: 'AI AUTOMATION',
    subtitle: 'LLM & AGENTS',
    colorClass: 'text-[#0B555B]',
  },
  {
    pillarId: 'full-stack',
    title: 'SOFTWARE DEV',
    subtitle: 'WEB & MOBILE',
    colorClass: 'text-[#1F5689]',
  },
  {
    pillarId: 'cloud-realtime',
    title: 'CLOUD SYSTEMS',
    subtitle: 'AWS & AZURE',
    colorClass: 'text-[#8F6309]',
  },
  {
    pillarId: 'growth-seo',
    title: 'TECHNICAL SEO',
    subtitle: 'SEARCH GROWTH',
    colorClass: 'text-[#4F9BA4]',
  },
];

const SAAS_PRODUCTS = [
  {
    abbr: 'CS',
    name: 'CYNBIT STUDIO',
    subtitle: 'CAREER INTELLIGENCE',
    badgeClass: 'bg-white text-[#0B555B]',
    pillarId: 'ai-agents' as ServicePillarId,
  },
  {
    abbr: 'spark',
    name: 'REVIO',
    subtitle: 'AI REVIEW ASSISTANT',
    badgeClass: 'bg-[#F6D39A] text-[#5C3B00]',
    pillarId: 'growth-seo' as ServicePillarId,
  },
  {
    abbr: 'TE',
    name: 'TENANTEASE',
    subtitle: 'PROPERTY ECOSYSTEM',
    badgeClass: 'bg-[#BCE0F2] text-[#0D4461]',
    pillarId: 'full-stack' as ServicePillarId,
  },
];

const DOMAINS = [
  {
    icon: Code2,
    title: 'Software engineering',
    desc: 'Secure full-stack development and cloud migration foundations.',
    pillarId: 'full-stack' as ServicePillarId,
  },
  {
    icon: Megaphone,
    title: 'Digital marketing & SEO',
    desc: 'Data-driven ROI engines merging technical SEO with creative precision.',
    pillarId: 'growth-seo' as ServicePillarId,
  },
  {
    icon: BrainCircuit,
    title: 'AI automation',
    desc: 'Custom LLMs and autonomous agents designed for cognitive operations.',
    pillarId: 'ai-agents' as ServicePillarId,
  },
  {
    icon: Cloud,
    title: 'Cloud infrastructure',
    desc: 'Zero-trust deployment across AWS and Azure for global business scale.',
    pillarId: 'cloud-realtime' as ServicePillarId,
  },
];

export function CynbitShowcase({ onPickTrackAndScroll, onJumpToBuilder }: CynbitShowcaseProps) {
  return (
    <>
      {/* ROW 1 — Custom IT Infrastructure + Proprietary SaaS Suite */}
      <section
        id="infrastructure"
        className="no-print mx-auto max-w-[1320px] px-4 pt-6 sm:px-6 lg:px-8 lg:pt-8"
      >
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left White Bento Card */}
          <div className="animate-hero-rise relative overflow-hidden rounded-[28px] bg-white p-7 sm:p-10 lg:col-span-7 border border-[#E6EBEB]">
            {/* Ambient drifting orb */}
            <div
              className="animate-soft-drift pointer-events-none absolute -bottom-24 right-8 h-80 w-80 rounded-full bg-[#EDF4F5]"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#E8F1F1] text-[#0B555B]">
                <Settings2 className="h-5 w-5" />
              </div>

              <h1 className="mt-8 font-display text-[32px] font-bold tracking-[-0.025em] text-[#14191A] sm:text-[40px]">
                Custom IT infrastructure
              </h1>
              <p className="mt-3 max-w-xl text-[15px] leading-[1.65] text-[#5C6669] sm:text-[16px]">
                Specialized software architecture and secure cloud foundations. We engineer
                scalable growth engines designed to accelerate technical maturity.
              </p>

              {/* 2×2 Interactive Track Cards */}
              <div className="mt-8 grid gap-3.5 sm:grid-cols-2">
                {INFRA_CARDS.map((card) => (
                  <button
                    key={card.title}
                    type="button"
                    onClick={() => onPickTrackAndScroll(card.pillarId)}
                    className="bento-lift group rounded-[18px] bg-[#F3F5F5] px-5 py-4 text-left border border-transparent hover:border-[#0B555B]/25 hover:bg-white hover:shadow-[0_12px_30px_rgba(11,85,91,0.08)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[13px] font-bold uppercase tracking-[0.04em] ${card.colorClass}`}
                      >
                        {card.title}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#8A9497] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100 group-hover:text-[#0B555B]" />
                    </div>
                    <p className="mt-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#7A8487]">
                      {card.subtitle}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Deep Teal Bento Card — Proprietary SaaS Suite */}
          <div className="animate-hero-rise delay-1 rounded-[28px] bg-[#0B555B] p-7 text-white sm:p-10 lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/12 text-white">
                <Archive className="h-5 w-5" />
              </div>

              <h2 className="mt-8 font-display text-[30px] font-bold tracking-[-0.025em] text-white sm:text-[36px]">
                Proprietary SaaS suite
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-white/80">
                Bespoke digital ecosystems engineered for specific market challenges and
                organizational excellence.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              {SAAS_PRODUCTS.map((product) => (
                <button
                  key={product.name}
                  type="button"
                  onClick={() => onPickTrackAndScroll(product.pillarId)}
                  className="bento-lift group flex w-full items-center gap-4 rounded-[18px] border border-white/14 bg-white/8 px-4 py-3.5 text-left backdrop-blur-sm hover:border-white/30 hover:bg-white/14"
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-[13px] font-bold ${product.badgeClass}`}
                  >
                    {product.abbr === 'spark' ? (
                      <Sparkles className="h-4 w-4" />
                    ) : (
                      product.abbr
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[12px] font-bold uppercase tracking-[0.06em] text-white">
                      {product.name}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-white/70">
                      {product.subtitle}
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-white/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ROW 2 — Human-centric impact */}
      <section
        id="impact"
        className="no-print mx-auto max-w-[1320px] px-4 pt-6 sm:px-6 lg:px-8"
      >
        <Reveal>
          <div className="rounded-[28px] bg-[#E8ECEC] p-7 sm:p-10 lg:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#8F6309] text-white">
                  <HeartHandshake className="h-5 w-5" />
                </div>

                <h2 className="mt-6 font-display text-[28px] font-bold tracking-[-0.025em] text-[#14191A] sm:text-[34px]">
                  Human-centric impact
                </h2>
                <p className="mt-3 max-w-xl text-[15px] leading-[1.65] text-[#4C5659]">
                  Beyond code, we invest in human potential. Through our partnership with{' '}
                  <strong className="font-semibold text-[#14191A]">Manav Seva Trust</strong>, we
                  provide Computer and IT teaching to rural areas and government schools, bridging
                  the digital divide wherever we can.
                </p>

                <button
                  type="button"
                  onClick={onJumpToBuilder}
                  className="group mt-6 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.09em] text-[#8F6309] transition-colors hover:text-[#6B4A05]"
                >
                  <span>Explore Our Mission</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
                <div className="bento-lift rounded-[20px] bg-white p-6 border border-[#DFE4E4] hover:shadow-[0_14px_32px_rgba(20,25,26,0.06)]">
                  <span className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#0B555B]">
                    BitElevate
                  </span>
                  <p className="mt-2.5 text-[13px] leading-[1.6] text-[#5C6669]">
                    100% remote software internships with daily GitHub code reviews.
                  </p>
                </div>

                <div className="bento-lift rounded-[20px] bg-white p-6 border border-[#DFE4E4] hover:shadow-[0_14px_32px_rgba(20,25,26,0.06)]">
                  <span className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#8F6309]">
                    Manav Seva
                  </span>
                  <p className="mt-2.5 text-[13px] leading-[1.6] text-[#5C6669]">
                    Tech-enabled support for community growth and wellness.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ROW 3 — Dark Domains & Animated Metrics Band */}
      <section id="domains" className="no-print mt-10 bg-[#14191A] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7AC7CF]">
                  Our Core Expertise
                </p>
                <h2 className="mt-2 font-display text-[32px] font-bold tracking-[-0.025em] text-white sm:text-[40px]">
                  Four domains.
                </h2>
              </div>
              <button
                type="button"
                onClick={onJumpToBuilder}
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/6 px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-white transition-all hover:border-[#7AC7CF]/50 hover:bg-white/12"
              >
                <span>Scope Your Build</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* 4 Domain Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {DOMAINS.map((domain, idx) => {
                const Icon = domain.icon;
                const delay = (['', 'delay-1', 'delay-2', 'delay-3'] as const)[idx] ?? '';
                return (
                  <Reveal key={domain.title} delayClass={delay}>
                    <button
                      type="button"
                      onClick={() => onPickTrackAndScroll(domain.pillarId)}
                      className="bento-lift group flex h-full w-full flex-col justify-between rounded-[22px] border border-white/8 bg-[#1E2527] p-6 text-left hover:border-[#7AC7CF]/40 hover:bg-[#232C2E]"
                    >
                      <div>
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/8 text-[#7AC7CF] transition-transform duration-200 group-hover:scale-110">
                          <Icon className="h-5 w-5" />
                        </span>
                        <h3 className="mt-5 font-display text-[19px] font-semibold text-white">
                          {domain.title}
                        </h3>
                        <p className="mt-2 text-[14px] leading-[1.6] text-[#9EA8AB]">
                          {domain.desc}
                        </p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#7AC7CF] opacity-80 group-hover:opacity-100">
                        <span>Estimate this track</span>
                        <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </button>
                  </Reveal>
                );
              })}
            </div>

            {/* 2×2 Animated Stats Bento */}
            <div className="grid grid-cols-2 gap-4 lg:col-span-4">
              <Reveal delayClass="delay-1">
                <div className="bento-lift flex h-full flex-col items-center justify-center rounded-[22px] border border-[#2E8B93]/25 bg-[#16272A] px-4 py-8 text-center">
                  <div className="font-display text-[36px] font-bold tracking-tight text-[#7AC7CF] sm:text-[40px]">
                    <AnimatedCounter end={98} suffix="%" />
                  </div>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8EA6AA]">
                    Retention
                  </p>
                </div>
              </Reveal>

              <Reveal delayClass="delay-2">
                <div className="bento-lift flex h-full flex-col items-center justify-center rounded-[22px] border border-white/8 bg-[#1E2527] px-4 py-8 text-center">
                  <div className="font-display text-[34px] font-bold tracking-tight text-[#7AC7CF] sm:text-[38px]">
                    24/7
                  </div>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E989B]">
                    Support
                  </p>
                </div>
              </Reveal>

              <Reveal delayClass="delay-3">
                <div className="bento-lift flex h-full flex-col items-center justify-center rounded-[22px] border border-white/8 bg-[#1E2527] px-4 py-8 text-center">
                  <div className="font-display text-[36px] font-bold tracking-tight text-[#B5D7DA] sm:text-[40px]">
                    <AnimatedCounter end={3} suffix="x" />
                  </div>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E989B]">
                    ROI Uplift
                  </p>
                </div>
              </Reveal>

              <Reveal delayClass="delay-4">
                <div className="bento-lift flex h-full flex-col items-center justify-center rounded-[22px] border border-white/8 bg-[#1E2527] px-4 py-8 text-center">
                  <div className="font-display text-[36px] font-bold tracking-tight text-[#7AC7CF] sm:text-[40px]">
                    <AnimatedCounter end={6} suffix="+" />
                  </div>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E989B]">
                    Global Reach
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

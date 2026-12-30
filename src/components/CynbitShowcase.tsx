import { AnimatePresence, motion } from 'framer-motion';
import {
  Archive,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  ChevronDown,
  Cloud,
  Code2,
  HeartHandshake,
  Megaphone,
  Settings2,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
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
  { pillarId: 'ai-agents', title: 'AI AUTOMATION', subtitle: 'LLM & AGENTS', colorClass: 'text-[#0B555B]' },
  { pillarId: 'full-stack', title: 'SOFTWARE DEV', subtitle: 'WEB & MOBILE', colorClass: 'text-[#1F5689]' },
  { pillarId: 'cloud-realtime', title: 'CLOUD SYSTEMS', subtitle: 'AWS & AZURE', colorClass: 'text-[#8F6309]' },
  { pillarId: 'growth-seo', title: 'TECHNICAL SEO', subtitle: 'SEARCH GROWTH', colorClass: 'text-[#4F9BA4]' },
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

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Architecture RFC',
    duration: 'Week 1',
    desc: 'We translate business goals into concrete API schemas, data models, UI flows, and transparent USD/INR sprint estimates before writing production code.',
  },
  {
    step: '02',
    title: 'Agile Engineering Sprints',
    duration: 'Weeks 2–5',
    desc: 'Weekly staging deployments, typed full-stack modules, and continuous GitHub PR reviews keep stakeholders inside the loop from day one.',
  },
  {
    step: '03',
    title: 'QA, Security & Observability',
    duration: 'Week 6',
    desc: 'Automated tests, validation rules, Core Web Vitals tuning, and structured logging ensure reliable performance under real traffic.',
  },
  {
    step: '04',
    title: 'Launch & Scale Handover',
    duration: 'Week 7+',
    desc: 'Zero-downtime deployment, clean runbooks, team walkthroughs, and ongoing monitoring support as your product grows.',
  },
];

const CASE_STUDIES = [
  {
    tag: 'AI AUTOMATION',
    metric: '−68%',
    metricLabel: 'Manual ticket triage',
    title: 'Grounded RAG Support Agent for SaaS Ops',
    summary:
      'Replaced repetitive L1 email and Slack triage with a tool-calling agent integrated with HubSpot, complete with human approval guardrails and audit logs.',
    stack: ['Python', 'LangGraph', 'pgvector', 'Slack API'],
    pillarId: 'ai-agents' as ServicePillarId,
  },
  {
    tag: 'PROPTECH SAAS',
    metric: '3.2×',
    metricLabel: 'Faster tenant onboarding',
    title: 'Unified Co-Living Operations Platform',
    summary:
      'Built on TenantEase foundations to automate digital KYC, rent reminders, maintenance tickets, and owner payouts across 140+ residential units.',
    stack: ['React 19', 'Node.js', 'MongoDB', 'Razorpay'],
    pillarId: 'full-stack' as ServicePillarId,
  },
  {
    tag: 'CLOUD REAL-TIME',
    metric: '<40ms',
    metricLabel: 'Sync latency p95',
    title: 'Multi-User Collaborative Workspace Engine',
    summary:
      'Architected a horizontally scalable WebSocket + Redis Pub/Sub backbone with containerized CI/CD observability and role-based access control.',
    stack: ['TypeScript', 'WebSockets', 'Redis', 'Docker'],
    pillarId: 'cloud-realtime' as ServicePillarId,
  },
];

const FAQS = [
  {
    q: 'How accurate is the live Scope Builder estimate?',
    a: 'Every calculation runs server-side using our real track baselines, module effort weights, and scale multipliers. Final proposals refine exact edge-case integrations after a 30-minute architecture call.',
  },
  {
    q: 'Can we start with an MVP and scale to Enterprise later?',
    a: 'Yes. We design clean modular boundaries from Sprint 1—typed APIs, clear database schemas, and automated checks—so upgrading from MVP Launch to Growth Scale never requires a rewrite.',
  },
  {
    q: 'How do Cynbit’s SaaS products (Revio, TenantEase, Studio) help my project?',
    a: 'Whenever your scope overlaps with workflows we already perfected in our proprietary suite, we reuse proven pipelines to cut weeks off delivery time and reduce custom engineering risk.',
  },
  {
    q: 'Do you support both USD and INR billing?',
    a: 'Yes. Toggle between USD and INR anywhere in the top navigation bar to view transparent ranges suited for both international and Indian teams.',
  },
];

export function CynbitShowcase({ onPickTrackAndScroll, onJumpToBuilder }: CynbitShowcaseProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* ROW 1 — Custom IT Infrastructure + Proprietary SaaS Suite */}
      <section
        id="infrastructure"
        className="no-print mx-auto max-w-[1320px] px-4 pt-6 sm:px-6 lg:px-8 lg:pt-8"
      >
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="animate-hero-rise relative overflow-hidden rounded-[28px] border border-[#E6EBEB] bg-white p-7 sm:p-10 lg:col-span-7">
            <div
              className="animate-soft-drift pointer-events-none absolute -bottom-24 right-8 h-80 w-80 rounded-full bg-[#EDF4F5]"
              aria-hidden="true"
            />
            <div className="relative z-10">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#E8F1F1] text-[#0B555B]">
                <Settings2 className="h-5 w-5" />
              </div>

              <h1 className="mt-8 font-display text-[34px] font-bold tracking-[-0.025em] text-[#14191A] sm:text-[42px]">
                Custom IT infrastructure
              </h1>
              <p className="mt-3 max-w-xl text-[15px] leading-[1.65] text-[#5C6669] sm:text-[16px]">
                Specialized software architecture and secure cloud foundations. We engineer
                scalable growth engines designed to accelerate technical maturity.
              </p>

              <div className="mt-8 grid gap-3.5 sm:grid-cols-2">
                {INFRA_CARDS.map((card) => (
                  <button
                    key={card.title}
                    type="button"
                    onClick={() => onPickTrackAndScroll(card.pillarId)}
                    className="bento-lift group rounded-[18px] border border-transparent bg-[#F3F5F5] px-5 py-4 text-left hover:border-[#0B555B]/25 hover:bg-white hover:shadow-[0_12px_30px_rgba(11,85,91,0.08)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[13px] font-bold uppercase tracking-[0.04em] ${card.colorClass}`}
                      >
                        {card.title}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#8A9497] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[#0B555B] group-hover:opacity-100" />
                    </div>
                    <p className="mt-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#7A8487]">
                      {card.subtitle}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="animate-hero-rise delay-1 flex flex-col justify-between rounded-[28px] bg-[#0B555B] p-7 text-white sm:p-10 lg:col-span-5">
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
                    {product.abbr === 'spark' ? <Sparkles className="h-4 w-4" /> : product.abbr}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[12px] font-bold uppercase tracking-[0.06em] text-white">
                      {product.name}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-white/70">
                      {product.subtitle}
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-white/60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ROW 2 — Human-centric impact */}
      <section id="impact" className="no-print mx-auto max-w-[1320px] px-4 pt-6 sm:px-6 lg:px-8">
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

                <Link
                  to="/impact"
                  className="group mt-6 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.09em] text-[#8F6309] transition-colors hover:text-[#6B4A05]"
                >
                  <span>Explore Our Mission</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
                <Link
                  to="/bitelevate"
                  className="bento-lift rounded-[20px] border border-[#DFE4E4] bg-white p-6 hover:shadow-[0_14px_32px_rgba(20,25,26,0.06)]"
                >
                  <span className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#0B555B]">
                    BitElevate
                  </span>
                  <p className="mt-2.5 text-[13px] leading-[1.6] text-[#5C6669]">
                    100% remote software internships with daily GitHub code reviews.
                  </p>
                </Link>

                <Link
                  to="/impact"
                  className="bento-lift rounded-[20px] border border-[#DFE4E4] bg-white p-6 hover:shadow-[0_14px_32px_rgba(20,25,26,0.06)]"
                >
                  <span className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#8F6309]">
                    Manav Seva
                  </span>
                  <p className="mt-2.5 text-[13px] leading-[1.6] text-[#5C6669]">
                    Tech-enabled support for community growth and wellness.
                  </p>
                </Link>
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
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {DOMAINS.map((domain, idx) => {
                const Icon = domain.icon;
                const delay = idx * 0.08;
                return (
                  <Reveal key={domain.title} delay={delay}>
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

            <div className="grid grid-cols-2 gap-4 lg:col-span-4">
              <Reveal delay={0.08}>
                <div className="bento-lift flex h-full flex-col items-center justify-center rounded-[22px] border border-[#2E8B93]/25 bg-[#16272A] px-4 py-8 text-center">
                  <div className="font-display text-[36px] font-bold tracking-tight text-[#7AC7CF] sm:text-[40px]">
                    <AnimatedCounter end={98} suffix="%" />
                  </div>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8EA6AA]">
                    Retention
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.16}>
                <div className="bento-lift flex h-full flex-col items-center justify-center rounded-[22px] border border-white/8 bg-[#1E2527] px-4 py-8 text-center">
                  <div className="font-display text-[34px] font-bold tracking-tight text-[#7AC7CF] sm:text-[38px]">
                    24/7
                  </div>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E989B]">
                    Support
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.24}>
                <div className="bento-lift flex h-full flex-col items-center justify-center rounded-[22px] border border-white/8 bg-[#1E2527] px-4 py-8 text-center">
                  <div className="font-display text-[36px] font-bold tracking-tight text-[#B5D7DA] sm:text-[40px]">
                    <AnimatedCounter end={3} suffix="x" />
                  </div>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E989B]">
                    ROI Uplift
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.32}>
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

      {/* ROW 4 — Engineering Delivery Process */}
      <section className="no-print mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0B555B]">
              How We Ship
            </p>
            <h2 className="mt-2 font-display text-[32px] font-bold tracking-[-0.025em] text-[#14191A] sm:text-[42px]">
              From raw idea to{' '}
              <em className="font-serif italic font-semibold text-[#0B555B]">production</em> in
              structured sprints.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#5C6669]">
              Every project follows a transparent cadence designed so founders and engineering
              leaders never guess what is happening next.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.08}>
              <article className="bento-lift flex h-full flex-col justify-between rounded-[24px] border border-[#E6EBEB] bg-white p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[22px] font-bold text-[#0B555B]">
                      {item.step}
                    </span>
                    <span className="rounded-full bg-[#E8F1F1] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0B555B]">
                      {item.duration}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-[18px] font-bold text-[#14191A]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-[1.6] text-[#5C6669]">{item.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ROW 5 — Selected Case Studies */}
      <section className="no-print border-y border-[#E1E6E6] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8F6309]">
                  Case Studies
                </p>
                <h2 className="mt-2 font-display text-[32px] font-bold tracking-[-0.025em] text-[#14191A] sm:text-[40px]">
                  Real-world <em className="font-serif italic font-semibold text-[#0B555B]">results</em>.
                </h2>
              </div>
              <Link
                to="/expertise"
                className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.08em] text-[#0B555B] hover:underline"
              >
                <span>Explore Services Hub</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {CASE_STUDIES.map((cs, idx) => (
              <Reveal key={cs.title} delay={idx * 0.09}>
                <article className="bento-lift flex h-full flex-col justify-between rounded-[24px] border border-[#E6EBEB] bg-[#F4F6F6] p-7">
                  <div>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0B555B]">
                      {cs.tag}
                    </span>
                    <div className="mt-4 flex items-baseline gap-2.5">
                      <span className="font-display text-[38px] font-extrabold leading-none text-[#14191A]">
                        {cs.metric}
                      </span>
                      <span className="text-[12px] font-medium text-[#5C6669]">
                        {cs.metricLabel}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-[19px] font-bold leading-snug text-[#14191A]">
                      {cs.title}
                    </h3>
                    <p className="mt-2.5 text-[13px] leading-[1.6] text-[#5C6669]">{cs.summary}</p>
                  </div>

                  <div className="mt-6">
                    <div className="flex flex-wrap gap-1.5">
                      {cs.stack.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] text-[#394245]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => onPickTrackAndScroll(cs.pillarId)}
                      className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0B555B] hover:underline"
                    >
                      <span>Scope similar build</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ROW 6 — Interactive FAQ Accordion */}
      <section className="no-print mx-auto max-w-[1000px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal>
          <div className="text-center">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0B555B]">
              Frequently Asked
            </p>
            <h2 className="mt-2 font-display text-[30px] font-bold tracking-[-0.025em] text-[#14191A] sm:text-[38px]">
              Clear answers before you build.
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <Reveal key={faq.q} delay={idx * 0.05}>
                <div className="overflow-hidden rounded-[20px] border border-[#E6EBEB] bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-[16px] font-bold text-[#14191A]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#0B555B] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-[#EEF1F1] px-6 py-4 text-[14px] leading-[1.65] text-[#5C6669]">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ROW 7 — Closing CTA Banner */}
      <section className="no-print mx-auto max-w-[1320px] px-4 pb-8 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-[#0B555B] px-7 py-14 text-center text-white sm:px-14 sm:py-16">
            <div
              className="animate-soft-drift pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/8"
              aria-hidden="true"
            />
            <div className="relative z-10 mx-auto max-w-2xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A8DDE2]">
                Start Your Blueprint
              </p>
              <h2 className="mt-3 font-display text-[32px] font-bold leading-tight tracking-[-0.025em] sm:text-[44px]">
                Ready to scope your next{' '}
                <em className="font-serif italic font-normal text-[#F6D39A]">breakthrough</em>?
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-white/80">
                Get an instant USD/INR estimate, sprint roadmap, and architecture brief—backed by
                MongoDB Atlas and reviewed by Cynbit&rsquo;s engineering board.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onJumpToBuilder}
                  className="bento-lift inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[13px] font-bold uppercase tracking-[0.06em] text-[#0B555B] hover:bg-[#F6D39A] hover:text-[#14191A]"
                >
                  <span>Launch Scope Builder</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-[13px] font-bold uppercase tracking-[0.06em] text-white transition hover:border-white/60 hover:bg-white/10"
                >
                  <span>Talk to Architects</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

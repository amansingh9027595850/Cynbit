import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Building2,
  Cloud,
  Code2,
  HeartHandshake,
  Megaphone,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { FloatingTelemetryVisual } from '../components/FloatingTelemetryVisual';
import { AnimatedCounter, PageShell, Reveal } from '../components/MotionPrimitives';
import type { ServicePillarId } from '../types';

export function StoryPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-[28px] border border-[#E6EBEB] bg-white p-8 sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#E8F1F1] px-3.5 py-1.5 text-[12px] font-semibold text-[#0B555B]">
                <Building2 className="h-3.5 w-3.5" />
                <span>Our Story · Founded in Jaipur</span>
              </span>
              <h1 className="mt-6 font-display text-[36px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#14191A] sm:text-[52px]">
                Engineering systems built to{' '}
                <em className="font-serif italic font-semibold text-[#0B555B]">endure</em>.
              </h1>
              <p className="mt-5 max-w-2xl text-[16px] leading-[1.7] text-[#5C6669]">
                Headquartered at Pratap Nagar, Jaipur, Cynbit Technologies started with a simple
                premise: bridge deep systems architecture with practical AI automation so growing teams
                can ship faster without accumulating brittle technical debt.
              </p>
            </div>
            <div className="lg:col-span-5">
              <FloatingTelemetryVisual
                leftLabel="STATUS"
                leftValue="100% Trust"
                rightLabel="INTELLIGENCE"
              />
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { year: '2024', title: 'Founded in Jaipur', desc: 'Incorporated with a focus on full-stack web engineering and cloud foundations.' },
              { year: '2025', title: 'Proprietary SaaS Suite', desc: 'Launched Cynbit Studio, Revio, and TenantEase across distinct verticals.' },
              { year: '2026', title: 'AI Agents & BitElevate', desc: 'Scaled autonomous LLM workflows alongside 16+ remote internship tracks.' },
            ].map((item, i) => (
              <Reveal key={item.year} delay={i * 0.08}>
                <div className="bento-lift rounded-[20px] border border-[#E6EBEB] bg-[#F4F6F6] p-6">
                  <span className="font-mono text-[13px] font-semibold text-[#0B555B]">{item.year}</span>
                  <h2 className="mt-2 font-display text-[19px] font-bold text-[#14191A]">{item.title}</h2>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#5C6669]">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/scope"
              className="inline-flex items-center gap-2 rounded-full bg-[#0B555B] px-6 py-3 text-[13px] font-bold uppercase tracking-[0.06em] text-white transition hover:bg-[#073D42]"
            >
              <span>Launch Scope Builder</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/team"
              className="inline-flex items-center gap-2 rounded-full border border-[#DCE3E3] bg-white px-6 py-3 text-[13px] font-bold uppercase tracking-[0.06em] text-[#14191A] hover:border-[#0B555B]"
            >
              <span>Meet The Team</span>
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

const TEAM = [
  {
    name: 'Mohak Saini',
    role: 'Founder & CEO',
    focus: 'Product strategy, client partnerships, and enterprise growth.',
    initials: 'MS',
    accent: 'bg-[#0B555B] text-white',
  },
  {
    name: 'Dhawan Nama',
    role: 'Co-Founder & CTO',
    focus: 'Distributed systems, autonomous AI agents, and cloud infrastructure.',
    initials: 'DN',
    accent: 'bg-[#14191A] text-[#7AC7CF]',
  },
  {
    name: 'Ashutosh Upadhyay',
    role: 'Co-Founder & Engineering Lead',
    focus: 'Full-stack architecture, developer tooling, and BitElevate mentorship.',
    initials: 'AU',
    accent: 'bg-[#8F6309] text-white',
  },
];

export function TeamPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E8F1F1] px-3.5 py-1.5 text-[12px] font-semibold text-[#0B555B]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Our Leadership</span>
            </span>
            <h1 className="mt-5 font-display text-[36px] font-extrabold tracking-[-0.03em] text-[#14191A] sm:text-[50px]">
              Meet the <em className="font-serif italic font-semibold text-[#0B555B]">architects</em>.
            </h1>
            <p className="mt-3 max-w-xl text-[16px] leading-[1.65] text-[#5C6669]">
              Builders, reviewers, and mentors committed to shipping clean code and measurable
              outcomes for global partners.
            </p>
          </div>
          <div className="lg:col-span-5">
            <FloatingTelemetryVisual
              leftLabel="DELIVERY"
              leftValue="98% Retention"
              rightLabel="ENGINEERING"
            />
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {TEAM.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.1}>
              <article className="bento-lift flex h-full flex-col justify-between rounded-[24px] border border-[#E6EBEB] bg-white p-7">
                <div>
                  <span
                    className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl font-display text-[18px] font-bold ${member.accent}`}
                  >
                    {member.initials}
                  </span>
                  <h2 className="mt-5 font-display text-[22px] font-bold text-[#14191A]">
                    {member.name}
                  </h2>
                  <p className="mt-1 font-mono text-[12px] font-semibold uppercase tracking-wider text-[#0B555B]">
                    {member.role}
                  </p>
                  <p className="mt-3 text-[14px] leading-[1.6] text-[#5C6669]">{member.focus}</p>
                </div>
                <Link
                  to="/contact"
                  className="mt-6 inline-flex items-center gap-1 text-[12px] font-bold uppercase tracking-[0.06em] text-[#14191A] hover:text-[#0B555B]"
                >
                  <span>Connect</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

export function ImpactPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-[28px] bg-[#E8ECEC] p-8 sm:p-12">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#8F6309] text-white">
            <HeartHandshake className="h-5 w-5" />
          </span>
          <h1 className="mt-6 max-w-3xl font-display text-[36px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#14191A] sm:text-[50px]">
            Human-centric{' '}
            <em className="font-serif italic font-semibold text-[#8F6309]">impact</em> beyond
            code.
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-[1.7] text-[#4C5659]">
            Through our partnership with <strong className="text-[#14191A]">Manav Seva Trust</strong>,
            Cynbit delivers practical computer literacy and IT education to rural communities and
            government schools—bridging the digital divide alongside our engineering mission.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { label: 'Remote Internship Tracks', val: 16, suffix: '+' },
              { label: 'Live Openings', val: 20, suffix: '' },
              { label: 'Partner Regions', val: 6, suffix: '+' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-[20px] bg-white p-6">
                <div className="font-display text-[40px] font-bold text-[#0B555B]">
                  <AnimatedCounter end={stat.val} suffix={stat.suffix} />
                </div>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#5C6669]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

interface ExpertisePageProps {
  onPickTrack: (pillarId: ServicePillarId) => void;
}

export function ExpertisePage({ onPickTrack }: ExpertisePageProps) {
  const pillars = [
    {
      id: 'ai-agents' as ServicePillarId,
      icon: BrainCircuit,
      title: 'Autonomous AI Agents & Automation',
      desc: 'Goal-driven LLM workflows, grounded RAG pipelines, tool orchestration, and human-in-the-loop safety rails.',
      tags: ['Python', 'FastAPI', 'LangGraph', 'pgvector'],
    },
    {
      id: 'full-stack' as ServicePillarId,
      icon: Code2,
      title: 'Full-Stack Web & SaaS Engineering',
      desc: 'High-performance React, TypeScript, and Node.js systems with clean APIs, RBAC, and billing built in.',
      tags: ['React 19', 'TypeScript', 'Node.js', 'MongoDB'],
    },
    {
      id: 'cloud-realtime' as ServicePillarId,
      icon: Cloud,
      title: 'Cloud Architecture & Real-Time Engines',
      desc: 'Zero-latency WebSockets, Redis Pub/Sub, CI/CD automation, and resilient multi-region cloud deployments.',
      tags: ['WebSockets', 'Redis', 'Docker', 'AWS'],
    },
    {
      id: 'growth-seo' as ServicePillarId,
      icon: Megaphone,
      title: 'Technical SEO & Conversion Systems',
      desc: 'Core Web Vitals tuning, structured JSON-LD schema, analytics telemetry, and interactive lead funnels.',
      tags: ['SSR', 'Schema.org', 'Lighthouse CI', 'Analytics'],
    },
  ];

  return (
    <PageShell>
      <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E8F1F1] px-3.5 py-1.5 text-[12px] font-semibold text-[#0B555B]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Technical Capabilities</span>
            </span>
            <h1 className="mt-5 font-display text-[36px] font-extrabold tracking-[-0.03em] text-[#14191A] sm:text-[50px]">
              Four core <em className="font-serif italic font-semibold text-[#0B555B]">domains</em>.
            </h1>
          </div>
          <Link
            to="/scope"
            className="inline-flex items-center gap-2 rounded-full bg-[#0B555B] px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.06em] text-white hover:bg-[#073D42]"
          >
            <Target className="h-4 w-4" />
            <span>Open Interactive Estimator</span>
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.id} delay={idx * 0.08}>
                <div className="bento-lift flex h-full flex-col justify-between rounded-[24px] border border-[#E6EBEB] bg-white p-7">
                  <div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8F1F1] text-[#0B555B]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h2 className="mt-5 font-display text-[22px] font-bold text-[#14191A]">
                      {p.title}
                    </h2>
                    <p className="mt-2.5 text-[14px] leading-[1.65] text-[#5C6669]">{p.desc}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-[#F3F5F5] px-2.5 py-0.5 font-mono text-[11px] text-[#394245]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Link
                    to="/scope"
                    onClick={() => onPickTrack(p.id)}
                    className="mt-6 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.08em] text-[#0B555B] hover:underline"
                  >
                    <span>Estimate this track</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}

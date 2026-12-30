import { ArrowRight, GitPullRequest, GraduationCap, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageShell, Reveal } from '../components/MotionPrimitives';

const TRACKS = [
  { name: 'Full-Stack Web Dev', desc: 'React 19, TypeScript, Node.js, MongoDB, and REST architecture.' },
  { name: 'AI / ML & LLM Agents', desc: 'Prompt workflows, RAG pipelines, Python, and tool calling.' },
  { name: 'Cloud & DevOps', desc: 'Docker containers, CI/CD pipelines, monitoring, and AWS.' },
  { name: 'UI/UX & Frontend Motion', desc: 'Design systems, accessibility, and fluid interactive interfaces.' },
];

export function BitElevatePage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-[28px] bg-[#0B555B] p-8 text-white sm:p-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-1.5 text-[12px] font-semibold text-white">
            <GraduationCap className="h-4 w-4" />
            <span>BitElevate Program · 100% Remote</span>
          </span>
          <h1 className="mt-6 max-w-3xl font-display text-[36px] font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-[52px]">
            Real sprints. Daily <em className="font-serif italic font-normal text-[#F6D39A]">GitHub</em> reviews.
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-[1.7] text-white/80">
            BitElevate bridges the gap between coursework and production engineering across 16+
            adaptive learning tracks.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRACKS.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.08}>
                <div className="bento-lift h-full rounded-[20px] border border-white/15 bg-white/8 p-5 backdrop-blur-sm">
                  <Terminal className="h-5 w-5 text-[#7AC7CF]" />
                  <h2 className="mt-4 font-display text-[17px] font-bold text-white">{t.name}</h2>
                  <p className="mt-2 text-[13px] leading-[1.55] text-white/75">{t.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/careers"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[13px] font-bold uppercase tracking-[0.06em] text-[#0B555B] hover:bg-[#F6D39A] hover:text-[#14191A]"
            >
              <span>Apply to BitElevate</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-[12px] text-white/85">
              <GitPullRequest className="h-4 w-4 text-[#7AC7CF]" />
              <span>Real PR Feedback Loops</span>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

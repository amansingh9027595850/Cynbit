import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Loader2, Send, Users, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { api } from '../lib/api';
import { AnimatedCounter, PageShell, Reveal } from '../components/MotionPrimitives';

const OPEN_ROLES = [
  { title: 'Full Stack Developer Intern', track: 'Web & SaaS', mode: 'Remote · Paid/Credit', level: 'Intern' },
  { title: 'AI Automation Engineer Intern', track: 'LLM & Agents', mode: 'Remote', level: 'Intern' },
  { title: 'React & Motion UI Developer', track: 'Frontend', mode: 'Remote / Jaipur', level: 'Junior' },
  { title: 'Cloud & DevOps Intern', track: 'AWS & Docker', mode: 'Remote', level: 'Intern' },
  { title: 'Technical SEO Strategist', track: 'Growth', mode: 'Remote', level: 'Associate' },
  { title: 'Backend Node.js / MongoDB Intern', track: 'APIs & Data', mode: 'Remote', level: 'Intern' },
];

export function CareersPage() {
  const [selectedRole, setSelectedRole] = useState<(typeof OPEN_ROLES)[number] | null>(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleApply = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedRole) return;
    setError(null);
    setSubmitting(true);
    try {
      const res = await api.submitApplication({
        fullName,
        email,
        roleTitle: selectedRole.title,
        track: selectedRole.track,
        portfolioUrl,
        note,
      });
      setSubmittedId(res.id);
      setFullName('');
      setEmail('');
      setPortfolioUrl('');
      setNote('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit application');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageShell>
      {/* Hero matching uploaded cynbit.in/impact screenshot */}
      <section className="relative overflow-hidden bg-white border-b border-[#E6EBEB]">
        <div
          className="animate-soft-drift pointer-events-none absolute right-[10%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(122,199,207,0.22)_0%,rgba(255,255,255,0)_70%)]"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-[1320px] items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F6ECD4] px-4 py-1.5 text-[12px] font-semibold text-[#5C3B00]">
              <Users className="h-3.5 w-3.5" />
              <span>Cynbit careers</span>
            </span>

            <h1 className="mt-6 font-display text-[44px] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#14191A] sm:text-[64px]">
              Explore the{' '}
              <em className="font-serif italic font-semibold text-[#0B555B]">opportunities</em> at
              Cynbit
            </h1>

            <p className="mt-5 max-w-xl text-[16px] leading-[1.65] text-[#5C6669]">
              At Cynbit, we don&rsquo;t just solve problems; we architect human-centric software
              solutions. We&rsquo;re looking for thinkers who value growth, technical discipline,
              and digital innovation.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center lg:col-span-5">
            <div className="font-display text-[64px] font-extrabold leading-none text-[#0B555B] sm:text-[78px]">
              <AnimatedCounter end={20} />
            </div>
            <p className="mt-2 font-mono text-[12px] font-semibold uppercase tracking-[0.2em] text-[#394245]">
              Live Openings
            </p>
          </div>
        </div>
      </section>

      {/* Openings Grid */}
      <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {OPEN_ROLES.map((role, idx) => (
            <Reveal key={role.title} delay={idx * 0.06}>
              <article className="bento-lift flex h-full flex-col justify-between rounded-[22px] border border-[#E6EBEB] bg-white p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#E8F1F1] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0B555B]">
                      {role.track}
                    </span>
                    <span className="font-mono text-[11px] text-[#7A8487]">{role.level}</span>
                  </div>
                  <h2 className="mt-4 font-display text-[19px] font-bold text-[#14191A]">
                    {role.title}
                  </h2>
                  <p className="mt-1 text-[13px] text-[#5C6669]">{role.mode}</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSubmittedId(null);
                    setError(null);
                    setSelectedRole(role);
                  }}
                  className="mt-6 inline-flex items-center justify-between rounded-full border border-[#DCE3E3] bg-[#F7F9F9] px-4 py-2 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0B555B] transition-colors hover:border-[#0B555B] hover:bg-[#0B555B] hover:text-white"
                >
                  <span>Apply Now</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Application Modal persisted to MongoDB */}
      <AnimatePresence>
        {selectedRole && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#14191A]/55 p-4 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              className="relative w-full max-w-lg rounded-[24px] bg-white p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedRole(null)}
                className="absolute right-4 top-4 rounded-full p-1.5 text-[#5C6669] hover:bg-[#F4F6F6]"
                aria-label="Close application modal"
              >
                <X className="h-4 w-4" />
              </button>

              {!submittedId ? (
                <form onSubmit={handleApply} className="space-y-4">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0B555B]">
                      Saved to MongoDB Atlas
                    </p>
                    <h2 className="mt-1 font-display text-[22px] font-bold text-[#14191A]">
                      {selectedRole.title}
                    </h2>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full Name *"
                      className="w-full rounded-[12px] border border-[#DCE3E3] bg-[#F7F9F9] px-3.5 py-2.5 text-[14px] focus:border-[#0B555B] focus:bg-white focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email Address *"
                      className="w-full rounded-[12px] border border-[#DCE3E3] bg-[#F7F9F9] px-3.5 py-2.5 text-[14px] focus:border-[#0B555B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <input
                    type="url"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    placeholder="GitHub / Portfolio URL"
                    className="w-full rounded-[12px] border border-[#DCE3E3] bg-[#F7F9F9] px-3.5 py-2.5 text-[14px] focus:border-[#0B555B] focus:bg-white focus:outline-none"
                  />

                  <textarea
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Tell us what you love building..."
                    className="w-full rounded-[12px] border border-[#DCE3E3] bg-[#F7F9F9] px-3.5 py-2.5 text-[14px] focus:border-[#0B555B] focus:bg-white focus:outline-none"
                  />

                  {error && (
                    <div className="rounded-[12px] bg-rose-50 px-3 py-2 text-[12px] text-rose-700">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B555B] px-5 py-3 text-[13px] font-bold text-white hover:bg-[#073D42] disabled:opacity-60"
                  >
                    {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                    <span>{submitting ? 'Submitting...' : 'Submit Application'}</span>
                  </button>
                </form>
              ) : (
                <div className="py-4 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#0B555B]" />
                  <h2 className="mt-3 font-display text-[22px] font-bold text-[#14191A]">
                    Application Received
                  </h2>
                  <p className="mt-1 font-mono text-[12px] text-[#0B555B]">Ref: {submittedId}</p>
                  <p className="mt-2 text-[13px] text-[#5C6669]">
                    Stored securely in Cynbit&rsquo;s MongoDB database.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedRole(null)}
                    className="mt-5 rounded-full bg-[#0B555B] px-6 py-2 text-[13px] font-bold text-white"
                  >
                    Done
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  );
}

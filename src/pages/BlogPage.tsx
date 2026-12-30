import { BookOpen, CheckCircle2, Loader2, Mail } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { api } from '../lib/api';
import { FloatingTelemetryVisual } from '../components/FloatingTelemetryVisual';
import { PageShell, Reveal } from '../components/MotionPrimitives';

const ARTICLES = [
  {
    tag: 'AI AGENTS',
    title: 'Moving from reactive chatbots to goal-driven autonomous workflows',
    readTime: '6 min read',
    excerpt: 'How structured tool-calling, retries, and human-in-the-loop checkpoints turn prototypes into reliable enterprise systems.',
  },
  {
    tag: 'ARCHITECTURE',
    title: 'Designing real-time multi-user engines with WebSockets & Redis',
    readTime: '8 min read',
    excerpt: 'Lessons from scaling collaborative state sync with predictable latency and conflict-free updates.',
  },
  {
    tag: 'CONVERSION',
    title: 'Why interactive scoping beats static contact forms',
    readTime: '5 min read',
    excerpt: 'Replacing blank inquiry boxes with instant USD/INR blueprints improves both buyer clarity and lead quality.',
  },
];

export function BlogPage() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await api.subscribeNewsletter(email);
      setStatus('success');
      setMessage(
        res.alreadySubscribed
          ? 'You are already subscribed to The Architect’s Digest.'
          : 'Subscribed! Saved to MongoDB Atlas.',
      );
      setEmail('');
    } catch (err) {
      setStatus('error');
      setMessage(err instanceof Error ? err.message : 'Subscription failed.');
    }
  };

  return (
    <PageShell>
      <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E8F1F1] px-3.5 py-1.5 text-[12px] font-semibold text-[#0B555B]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>The Architect&rsquo;s Digest</span>
            </span>
            <h1 className="mt-5 font-display text-[36px] font-extrabold tracking-[-0.03em] text-[#14191A] sm:text-[50px]">
              Technical <em className="font-serif italic font-semibold text-[#0B555B]">insights</em>{' '}
              &amp; notes.
            </h1>
          </div>
          <div className="lg:col-span-5">
            <FloatingTelemetryVisual
              leftLabel="READERS"
              leftValue="25k+ Active"
              rightLabel="STRATEGY"
              accent="gold"
            />
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {ARTICLES.map((post, idx) => (
            <Reveal key={post.title} delay={idx * 0.08}>
              <article className="bento-lift flex h-full flex-col justify-between rounded-[24px] border border-[#E6EBEB] bg-white p-7">
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="font-semibold text-[#0B555B]">{post.tag}</span>
                    <span className="text-[#7A8487]">{post.readTime}</span>
                  </div>
                  <h2 className="mt-4 font-display text-[20px] font-bold leading-snug text-[#14191A]">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-[14px] leading-[1.6] text-[#5C6669]">{post.excerpt}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Newsletter backed by MongoDB */}
        <Reveal delay={0.15} className="mt-10">
          <div className="rounded-[28px] bg-[#14191A] p-8 text-white sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#7AC7CF]">
                  <Mail className="h-3.5 w-3.5" />
                  <span>Weekly Newsletter</span>
                </div>
                <h2 className="mt-2 font-display text-[24px] font-bold">
                  Get engineering deep dives in your inbox
                </h2>
              </div>

              <form onSubmit={handleSubscribe} className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="flex-1 rounded-full border border-white/15 bg-white/10 px-4 py-3 text-[14px] text-white placeholder:text-white/50 focus:border-[#7AC7CF] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#7AC7CF] px-6 py-3 text-[13px] font-bold text-[#14191A] hover:bg-white disabled:opacity-60"
                >
                  {status === 'loading' ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Subscribe'}
                </button>
              </form>
            </div>
            {message && (
              <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-[12px] text-[#7AC7CF]">
                <CheckCircle2 className="h-4 w-4" />
                <span>{message}</span>
              </p>
            )}
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}

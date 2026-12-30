import { ArrowRight, CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import { PageShell } from '../components/MotionPrimitives';

export function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [topic, setTopic] = useState('AI Agents & Automation');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await api.submitContact({ fullName, email, company, topic, message });
      setSavedId(res.id);
      setFullName('');
      setEmail('');
      setCompany('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send message');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageShell>
      <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E8F1F1] px-3.5 py-1.5 text-[12px] font-semibold text-[#0B555B]">
              <span>Contact Cynbit</span>
            </span>
            <h1 className="mt-5 font-display text-[36px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#14191A] sm:text-[48px]">
              Let&rsquo;s build something{' '}
              <em className="font-serif italic font-semibold text-[#0B555B]">durable</em>.
            </h1>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#5C6669]">
              Send us a direct message (persisted in MongoDB Atlas) or use the interactive Scope
              Builder for an instant USD/INR estimate first.
            </p>

            <div className="mt-8 space-y-4 text-[14px] text-[#394245]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-[#0B555B]" />
                <span>32/115 Pratap Nagar, Jaipur, Rajasthan 302033</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#0B555B]" />
                <a href="mailto:opportunities@cynbit.in" className="hover:text-[#0B555B]">
                  opportunities@cynbit.in
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#0B555B]" />
                <span>+91 89479 62667</span>
              </div>
            </div>

            <Link
              to="/scope"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#0B555B] px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.06em] text-white hover:bg-[#073D42]"
            >
              <span>Try Live Scope Builder</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="rounded-[28px] border border-[#E6EBEB] bg-white p-7 sm:p-9 lg:col-span-7">
            {!savedId ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[12px] font-semibold text-[#14191A]">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Priya Sharma"
                      className="mt-1.5 w-full rounded-[12px] border border-[#DCE3E3] bg-[#F7F9F9] px-3.5 py-2.5 text-[14px] focus:border-[#0B555B] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#14191A]">Email *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="priya@company.com"
                      className="mt-1.5 w-full rounded-[12px] border border-[#DCE3E3] bg-[#F7F9F9] px-3.5 py-2.5 text-[14px] focus:border-[#0B555B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[12px] font-semibold text-[#14191A]">Company</label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Acme Inc."
                      className="mt-1.5 w-full rounded-[12px] border border-[#DCE3E3] bg-[#F7F9F9] px-3.5 py-2.5 text-[14px] focus:border-[#0B555B] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-[#14191A]">Topic *</label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-[12px] border border-[#DCE3E3] bg-[#F7F9F9] px-3.5 py-2.5 text-[14px] focus:border-[#0B555B] focus:bg-white focus:outline-none"
                    >
                      <option>AI Agents &amp; Automation</option>
                      <option>Full-Stack Web &amp; SaaS</option>
                      <option>Cloud &amp; Real-Time</option>
                      <option>Technical SEO &amp; Growth</option>
                      <option>General Partnership</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[12px] font-semibold text-[#14191A]">Message *</label>
                  <textarea
                    rows={4}
                    required
                    minLength={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your goals, timeline, or question..."
                    className="mt-1.5 w-full rounded-[12px] border border-[#DCE3E3] bg-[#F7F9F9] px-3.5 py-2.5 text-[14px] focus:border-[#0B555B] focus:bg-white focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="rounded-[12px] bg-rose-50 px-3.5 py-2 text-[13px] text-rose-700">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B555B] px-6 py-3 text-[13px] font-bold uppercase tracking-[0.06em] text-white hover:bg-[#073D42] disabled:opacity-60"
                >
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  <span>{submitting ? 'Saving to MongoDB...' : 'Send Inquiry'}</span>
                </button>
              </form>
            ) : (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto h-11 w-11 text-[#0B555B]" />
                <h2 className="mt-4 font-display text-[24px] font-bold text-[#14191A]">
                  Message Saved
                </h2>
                <p className="mt-1 font-mono text-[12px] text-[#0B555B]">Reference: {savedId}</p>
                <p className="mt-2 text-[14px] text-[#5C6669]">
                  Stored in MongoDB Atlas. Our team will respond within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSavedId(null)}
                  className="mt-6 rounded-full border border-[#DCE3E3] px-5 py-2 text-[13px] font-semibold text-[#14191A] hover:border-[#0B555B]"
                >
                  Send Another Message
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

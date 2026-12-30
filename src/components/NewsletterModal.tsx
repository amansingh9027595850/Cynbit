import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Compass,
  Loader2,
  Mail,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { api } from '../lib/api';

interface NewsletterModalProps {
  open: boolean;
  onClose: () => void;
}

const AVATAR_COLORS = [
  'bg-[#2E8B93] text-white',
  'bg-[#C27849] text-white',
  'bg-[#9AB8C9] text-[#14191A]',
  'bg-[#E6B89C] text-[#4A2511]',
];

export function NewsletterModal({ open, onClose }: NewsletterModalProps) {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [alreadySubscribed, setAlreadySubscribed] = useState(false);

  const handleClose = () => {
    setError(null);
    setSuccess(false);
    setAlreadySubscribed(false);
    onClose();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await api.subscribeNewsletter(email.trim());
      setAlreadySubscribed(Boolean(res.alreadySubscribed));
      setSuccess(true);
      setEmail('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to subscribe right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14191A]/50 p-4 backdrop-blur-[4px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="newsletter-modal-title"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[780px] overflow-hidden rounded-[28px] bg-white shadow-[0_32px_90px_rgba(11,40,44,0.32)]"
          >
            <button
              type="button"
              onClick={handleClose}
              className="absolute right-5 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#F1F4F4] text-[#394245] transition-colors hover:bg-[#E1E6E6] hover:text-[#14191A]"
              aria-label="Close newsletter modal"
            >
              <X className="h-4 w-4" />
            </button>

            <AnimatePresence mode="wait">
              {!success ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="grid md:grid-cols-12"
                >
                  {/* Left Deep Teal Panel */}
                  <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0B555B] via-[#094C52] to-[#063A3F] p-8 text-white sm:p-10 md:col-span-5">
                    {/* Subtle geometric grid lines */}
                    <div
                      className="pointer-events-none absolute inset-0 opacity-[0.09]"
                      style={{
                        backgroundImage:
                          'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
                        backgroundSize: '42px 42px',
                      }}
                      aria-hidden="true"
                    />

                    <div className="relative z-10">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/14">
                        <Compass className="h-5 w-5 text-white" />
                      </span>

                      <h2
                        id="newsletter-modal-title"
                        className="mt-7 font-display text-[28px] font-extrabold uppercase leading-[1.06] tracking-[-0.02em] text-white"
                      >
                        The
                        <br />
                        Architect&rsquo;s
                        <br />
                        Digest.
                      </h2>

                      <div className="mt-4 h-[2px] w-10 bg-white/70" />

                      <p className="mt-4 text-[14px] leading-[1.6] text-white/80">
                        Weekly insights on neural infrastructure and digital growth.
                      </p>
                    </div>

                    <div className="relative z-10 mt-10">
                      <div className="flex items-center -space-x-2">
                        {['AR', 'MK', 'SP', 'DK'].map((init, i) => (
                          <span
                            key={init}
                            className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#094C52] font-display text-[10px] font-bold ${AVATAR_COLORS[i]}`}
                          >
                            {init}
                          </span>
                        ))}
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#094C52] bg-[#16747C] font-mono text-[10px] font-bold text-white">
                          25k
                        </span>
                      </div>
                      <p className="mt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/70">
                        Join the inner circle
                      </p>
                    </div>
                  </div>

                  {/* Right White Form Panel */}
                  <div className="flex flex-col justify-center p-8 sm:p-10 md:col-span-7">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B555B]">
                      Newsletter
                    </p>
                    <h3 className="mt-2 font-display text-[26px] font-extrabold tracking-[-0.025em] text-[#14191A] sm:text-[28px]">
                      Zero Noise. High Strategy.
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.6] text-[#5C6669]">
                      We only send one editorial briefing per week. No spam, just pure technical
                      and creative mastery.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                      <div>
                        <label
                          htmlFor="newsletter-email"
                          className="block font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5C6669]"
                        >
                          Business Email
                        </label>
                        <div className="relative mt-2">
                          <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A9497]" />
                          <input
                            id="newsletter-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="architect@company.com"
                            className="w-full rounded-full border border-[#DCE3E3] bg-[#F3F5F5] py-3.5 pl-11 pr-4 text-[14px] text-[#14191A] placeholder:text-[#8A9497] transition-colors focus:border-[#0B555B] focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>

                      {error && (
                        <div className="rounded-xl bg-rose-50 px-3.5 py-2 text-[12px] text-rose-700">
                          {error}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="bento-lift inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B555B] px-6 py-3.5 text-[13px] font-bold uppercase tracking-[0.08em] text-white hover:bg-[#073D42] disabled:opacity-60"
                      >
                        {submitting ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <>
                            <span>Subscribe Now</span>
                            <ArrowRight className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    </form>

                    <div className="mt-7 flex items-center justify-between border-t border-[#EEF1F1] pt-4 text-[#8A9497]">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
                        Secure &amp; Private
                      </span>
                      <ShieldCheck className="h-4 w-4" />
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="flex min-h-[380px] flex-col items-center justify-center bg-gradient-to-b from-[#EEF5F5] to-[#FFFFFF] px-8 py-14 text-center"
                >
                  <motion.div
                    initial={{ scale: 0.6, rotate: -10 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                    className="flex h-20 w-20 items-center justify-center rounded-[22px] bg-[#0B555B] text-white shadow-[0_18px_36px_rgba(11,85,91,0.28)]"
                  >
                    <BadgeCheck className="h-9 w-9" />
                  </motion.div>

                  <h2
                    id="newsletter-modal-title"
                    className="mt-7 font-display text-[32px] font-extrabold uppercase tracking-[-0.02em] text-[#14191A] sm:text-[38px]"
                  >
                    You&rsquo;re in the loop.
                  </h2>
                  <p className="mt-2 text-[15px] text-[#5C6669]">
                    {alreadySubscribed
                      ? 'You’re already subscribed — welcome back to the network.'
                      : 'Success! Welcome to the network.'}
                  </p>

                  <button
                    type="button"
                    onClick={handleClose}
                    className="bento-lift mt-8 rounded-full bg-[#14191A] px-8 py-3.5 text-[12px] font-bold uppercase tracking-[0.1em] text-white hover:bg-[#0B555B]"
                  >
                    Return to Site
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

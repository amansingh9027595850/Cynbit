import { motion } from 'framer-motion';
import { BrainCircuit, ShieldCheck, Sparkles, Zap } from 'lucide-react';

interface FloatingTelemetryVisualProps {
  leftLabel?: string;
  leftValue?: string;
  rightLabel?: string;
  accent?: 'teal' | 'gold';
}

export function FloatingTelemetryVisual({
  leftLabel = 'STATUS',
  leftValue = '100% Trust',
  rightLabel = 'INTELLIGENCE',
  accent = 'teal',
}: FloatingTelemetryVisualProps) {
  const rightIconBg = accent === 'gold' ? 'bg-[#8F6309]' : 'bg-[#0B555B]';
  const barColor = accent === 'gold' ? 'bg-[#8F6309]' : 'bg-[#0B555B]';

  return (
    <div
      className="relative hidden min-h-[220px] items-center justify-center lg:flex"
      aria-hidden="true"
    >
      {/* Subtle concentric ambient halo */}
      <div className="pointer-events-none absolute h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,rgba(122,199,207,0.18)_0%,rgba(255,255,255,0)_70%)]" />

      {/* Connecting horizontal track with traveling pulse dot */}
      <div className="relative flex w-full max-w-[440px] items-center justify-between gap-4">
        <div className="pointer-events-none absolute left-16 right-16 top-1/2 h-[2px] -translate-y-1/2 bg-[#E3EBEB]">
          <motion.div
            animate={{ x: ['0%', '100%', '0%'] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-[4px] h-[10px] w-[10px] rounded-full bg-[#7AC7CF] shadow-[0_0_12px_rgba(122,199,207,0.9)]"
          />
        </div>

        {/* Left Floating Card: Status / Trust */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10 flex items-center gap-3.5 rounded-[22px] border border-[#E6EBEB] bg-white px-5 py-4 shadow-[0_18px_42px_rgba(20,25,26,0.06)]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F6ECD4] text-[#8F6309]">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#7A8487]">
              {leftLabel}
            </p>
            <p className="mt-0.5 font-display text-[15px] font-bold text-[#14191A]">
              {leftValue}
            </p>
          </div>
        </motion.div>

        {/* Center subtle drifting sparkle node */}
        <motion.span
          animate={{ rotate: [0, 90, 180, 270, 360], scale: [1, 1.15, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE8E8] bg-white text-[#7AC7CF] shadow-sm"
        >
          <Sparkles className="h-3.5 w-3.5" />
        </motion.span>

        {/* Right Floating Card: Intelligence + animated bar */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          className="relative z-10 min-w-[180px] rounded-[22px] border border-[#E6EBEB] bg-white px-5 py-4 shadow-[0_18px_42px_rgba(20,25,26,0.06)]"
        >
          <div className="flex items-center gap-3">
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white ${rightIconBg}`}
            >
              {accent === 'gold' ? (
                <Zap className="h-4.5 w-4.5" />
              ) : (
                <BrainCircuit className="h-4.5 w-4.5" />
              )}
            </span>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#14191A]">
              {rightLabel}
            </p>
          </div>

          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#E8F1F1]">
            <motion.div
              animate={{ width: ['38%', '88%', '56%', '94%', '38%'] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className={`h-full rounded-full ${barColor}`}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  durationMs?: number;
}

export function AnimatedCounter({ end, suffix = '', durationMs = 1100 }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const startTime = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * end));
      if (progress < 1) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [isInView, end, durationMs]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

export function CynbitLogo() {
  return (
    <svg
      width="98"
      height="36"
      viewBox="0 0 112 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Cynbit"
    >
      <path
        d="M27.5 34C13.5 34 6 28.4 6 21C6 13.6 13.5 8 27.5 8C37 8 44 13.2 56 21C68 28.8 75 34 84.5 34C98.5 34 106 28.4 106 21C106 13.6 98.5 8 84.5 8C75 8 68 13.2 56 21"
        stroke="#0B555B"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <text
        x="15"
        y="26"
        fill="#0B555B"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontSize="14.5"
        fontWeight="800"
        letterSpacing="0.03em"
      >
        YN
      </text>
      <text
        x="68"
        y="26"
        fill="#0B555B"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontSize="14.5"
        fontWeight="800"
        letterSpacing="0.03em"
      >
        BIT
      </text>
    </svg>
  );
}

import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayClass?: '' | 'delay-1' | 'delay-2' | 'delay-3' | 'delay-4';
}

export function Reveal({ children, className = '', delayClass = '' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${delayClass} ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  durationMs?: number;
}

export function AnimatedCounter({ end, suffix = '', durationMs = 1100 }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(end);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!startedRef.current && entries.some((e) => e.isIntersecting)) {
          startedRef.current = true;
          const startTime = performance.now();

          const tick = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(1, elapsed / durationMs);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(eased * end));
            if (progress < 1) {
              window.requestAnimationFrame(tick);
            }
          };

          window.requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [end, durationMs]);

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

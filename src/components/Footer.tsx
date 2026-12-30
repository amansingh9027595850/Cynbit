import { CynbitLogo } from './MotionPrimitives';

export function Footer() {
  return (
    <footer className="no-print mt-14 border-t border-[#E1E6E6] bg-white">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-4 px-4 py-8 text-[13px] text-[#5C6669] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <CynbitLogo />
          <span className="text-[#D4DCDC]">|</span>
          <span>32/115 Pratap Nagar, Jaipur, Rajasthan 302033</span>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono text-[12px]">
          <a href="mailto:opportunities@cynbit.in" className="text-[#0B555B] hover:underline">
            opportunities@cynbit.in
          </a>
          <span className="text-[#D4DCDC]">·</span>
          <a
            href="https://www.cynbit.in/"
            target="_blank"
            rel="noreferrer"
            className="text-[#14191A] hover:text-[#0B555B] hover:underline"
          >
            cynbit.in
          </a>
        </div>
      </div>
    </footer>
  );
}

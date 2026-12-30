export function Footer() {
  return (
    <footer className="no-print mt-12 border-t border-[#D6D3CD] bg-[#F3F1ED]">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-3 px-4 py-6 text-[13px] text-[#57534E] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <a href="mailto:opportunities@cynbit.in" className="font-mono text-[12px] text-[#00288E] hover:underline">
            opportunities@cynbit.in
          </a>
          <span className="text-[#D6D3CD]">·</span>
          <span>32/115 Pratap Nagar, Jaipur, Rajasthan 302033</span>
          <span className="text-[#D6D3CD]">·</span>
          <a
            href="https://www.cynbit.in/"
            target="_blank"
            rel="noreferrer"
            className="font-mono text-[12px] text-[#1C1917] hover:text-[#00288E] hover:underline"
          >
            cynbit.in
          </a>
        </div>

        <div className="font-mono text-[12px] text-[#57534E]">
          Cynbit Blueprint Engine · React 19 + Express 5
        </div>
      </div>
    </footer>
  );
}

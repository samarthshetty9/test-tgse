import Link from 'next/link';

// Thin strip under the hero. The hero already carries the vacation offer, so
// this only has to point at the program, not repeat the whole pitch.
const VacationBanner = () => {
  return (
    <Link
      href="/vacation-classes"
      className="group block border-y border-[#F3D03E]/30 bg-gradient-hero"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2.5 text-center sm:py-3">

        <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[11px] font-medium leading-snug text-white sm:text-xs md:text-sm sm:leading-4 md:leading-5">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F3D03E]"></span>
            <span className="sm:hidden">Vacation classes</span>
            <span className="hidden sm:inline">Summer vacation classes, Grade 6th to 10th</span>
          </span>
          <span className="text-white/40">&middot;</span>
          <span>2 April to 24 May 2027</span>
          <span className="text-white/40">&middot;</span>
          <span>45 days</span>
        </p>

        <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold text-[#F3D03E] transition-transform duration-300 group-hover:translate-x-0.5 sm:text-xs md:text-sm">
          <span className="hidden sm:inline">See the program</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 md:h-4 md:w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </span>

      </div>
    </Link>
  );
};

export default VacationBanner;

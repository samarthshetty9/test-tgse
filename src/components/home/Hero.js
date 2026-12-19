import Link from 'next/link';
import { AnnualReportHeroLink } from '@/components/shared/AnnualReport';

const Hero = () => {
  return (
    <section className="bg-gradient-hero relative flex items-center justify-center overflow-hidden pt-28 pb-4 md:pt-36 md:pb-24">

      {/* 1. BACKGROUND GLOWS (Design) */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#F3D03E] opacity-10 blur-3xl md:h-96 md:w-96"></div>
      <div className="pointer-events-none absolute -bottom-28 -right-20 h-64 w-64 rounded-full bg-[#F3D03E] opacity-10 blur-3xl md:h-[500px] md:w-[500px]"></div>

      {/* 2. PATTERN OVERLAY */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '22px 22px' }}
      ></div>

      {/* 3. DOODLE ACCENTS (school stationery, kept quiet) */}
      <svg
        className="tgse-float pointer-events-none absolute left-4 top-24 h-9 w-9 text-[#F3D03E]/70 sm:left-12 sm:top-32 sm:h-12 sm:w-12"
        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
      >
        <path d="M12 3l2.4 5.3 5.6.7-4.1 3.9 1 5.6-4.9-2.7-4.9 2.7 1-5.6L4 9l5.6-.7z" />
      </svg>
      <svg
        className="tgse-float-slow pointer-events-none absolute bottom-10 left-8 hidden h-14 w-24 text-[#F3D03E]/50 sm:block"
        viewBox="0 0 96 32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
      >
        <path d="M4 22c8-14 16 8 24-4s16 8 24-4 16 8 24-4" />
      </svg>
      <svg
        className="tgse-wiggle pointer-events-none absolute right-4 top-32 hidden h-10 w-10 text-[#F3D03E]/60 sm:right-14 sm:top-40 sm:block md:h-14 md:w-14"
        viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      >
        <path d="M24 6l4.6 11.4L40 22l-11.4 4.6L24 38l-4.6-11.4L8 22l11.4-4.6z" />
        <circle cx="38" cy="10" r="2" fill="currentColor" stroke="none" />
      </svg>

      {/* The annual report, as a quiet tab at the right of the hero on wide
          screens. Below lg it becomes a pill under the phone numbers. */}
      <AnnualReportHeroLink variant="tab" />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-5 text-center sm:px-8">

        {/* --- ADMISSIONS PILL --- */}
        <div className="animate-on-scroll mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm md:mb-6 md:px-4">
          <span className="relative flex h-2.5 w-2.5 md:h-3 md:w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F3D03E] opacity-75"></span>
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#F3D03E] md:h-3 md:w-3"></span>
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white sm:text-xs md:text-sm">
            Admissions Open &middot; Limited Seats
          </span>
        </div>

        {/* Heading */}
        <h1
          className="animate-on-scroll mb-3 font-serif font-bold leading-[1.03] tracking-tight text-white drop-shadow-lg md:mb-4"
          style={{ animationDelay: '0.2s', fontSize: 'clamp(2.15rem, 8.6vw, 4.75rem)' }}
        >
          <span className="block">Summer Vacation</span>
          <span className="block">Classes</span>
          <span className="relative mt-1 block text-[#F3D03E]">
            Grade 6th to 10th
            <svg
              className="mx-auto mt-2 h-2.5 w-40 text-[#F3D03E]/80 sm:w-56 md:mt-3 md:h-3 md:w-72"
              viewBox="0 0 220 12" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"
            >
              <path d="M3 8.5c20-6 40 4 60-1s40 5 60-2 40 5 94-2" />
            </svg>
          </span>
        </h1>

        {/* Dates and length */}
        <div
          className="animate-on-scroll mb-4 mt-2 flex flex-wrap items-center justify-center gap-2 md:mb-5"
          style={{ animationDelay: '0.3s' }}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F3D03E]/50 bg-white/10 px-3 py-1 text-[11px] font-bold tracking-wide text-white backdrop-blur-sm sm:text-xs md:px-4 md:py-1.5 md:text-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-[#F3D03E] md:h-4 md:w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            2 April to 24 May 2027
          </span>
          <span className="tgse-sway inline-flex items-center gap-1.5 rounded-full border border-[#F3D03E]/50 bg-[#F3D03E]/15 px-3 py-1 text-[11px] font-bold tracking-wide text-[#F3D03E] sm:text-xs md:px-4 md:py-1.5 md:text-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 md:h-4 md:w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
            45 days
          </span>
        </div>

        {/* Subtext */}
        <p
          className="animate-on-scroll mb-6 max-w-xl text-[0.98rem] font-light leading-relaxed text-white/95 sm:text-lg md:mb-8 md:max-w-2xl md:text-xl sm:leading-7 md:leading-7"
          style={{ animationDelay: '0.4s' }}
        >
          Skills, AI and subjects for Grade 6th to 10th at our Tadasinakoppa
          campus, Dharwad. Fees and timings on call.
        </p>

        {/* Buttons */}
        <div
          className="animate-on-scroll flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4"
          style={{ animationDelay: '0.6s' }}
        >
          <Link
            href="/vacation-classes"
            className="btn-shine flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-3 text-base font-bold text-[#5D1528] shadow-[0_0_24px_rgba(255,255,255,0.35)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:bg-gray-100 hover:shadow-[0_0_34px_rgba(255,255,255,0.55)] sm:w-auto md:py-3.5"
          >
            Register Now
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>

          <a
            href="tel:+919591043381"
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/45 bg-white/10 px-8 py-3 text-center font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:bg-white/20 sm:w-auto md:py-3.5"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
            </svg>
            Call 95910 43381
          </a>
        </div>

        {/* Other numbers, kept quiet */}
        <p className="animate-on-scroll mt-4 text-[11px] tracking-wide text-white/75 sm:text-xs" style={{ animationDelay: '0.7s' }}>
          Also on 95380 01300 &middot; 98862 28821 &middot; 98806 10767
        </p>

        {/* Same annual report link on phones and tablets, where the hero has no
            free space at its right edge. */}
        <div className="mt-4 lg:hidden">
          <AnnualReportHeroLink variant="pill" />
        </div>
      </div>
    </section>
  );
};

export default Hero;

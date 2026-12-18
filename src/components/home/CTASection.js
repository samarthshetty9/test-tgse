import Link from 'next/link';

const CTASection = () => {
  return (
    // Reusing your existing .bg-gradient-hero class for the background
    <section className="bg-gradient-hero relative overflow-hidden px-5 py-16 text-center text-white md:py-20">
      {/* Soft glows, same language as the hero */}
      <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-[#F3D03E] opacity-10 blur-3xl"></div>
      <div className="pointer-events-none absolute -bottom-16 -right-10 h-56 w-56 rounded-full bg-[#F3D03E] opacity-10 blur-3xl"></div>

      <div className="relative mx-auto max-w-4xl">

        {/* Heading */}
        <h2 className="mb-4 font-serif text-[2rem] font-bold leading-[1.1] sm:text-3xl md:mb-6 md:text-5xl sm:leading-9 md:leading-none">
          Ready to Join the TGSE Family?
        </h2>

        {/* Hand-drawn underline */}
        <svg className="mx-auto mb-4 h-2.5 w-40 text-[#F3D03E]/80 sm:w-52 md:mb-6 md:w-64" viewBox="0 0 220 12" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <path d="M3 8.5c20-6 40 4 60-1s40 5 60-2 40 5 94-2" />
        </svg>

        {/* Subtext */}
        <p className="mx-auto mb-8 max-w-xl text-[0.98rem] leading-relaxed opacity-90 sm:text-base md:mb-10 md:max-w-none md:text-xl sm:leading-6 md:leading-7">
          Take the first step towards excellence. Apply now for admissions and
          give your child the gift of quality education.
        </p>

        {/* Button Group */}
        <div className="mx-auto flex max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center sm:gap-6">

          {/* Primary Button: White background with Maroon text */}
          <Link href="/contact" className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-white px-8 py-3 font-semibold text-[#721D32] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-gray-100 sm:w-auto">
            Start Application
          </Link>

          {/* Secondary Button: Transparent with White Border */}
          <Link href="/contact" className="flex min-h-[48px] w-full items-center justify-center rounded-full border border-white px-8 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-white/10 sm:w-auto">
            Contact Us
          </Link>

        </div>
      </div>
    </section>
  );
};

export default CTASection;

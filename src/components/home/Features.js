import React from 'react';

// SVG Icons (Same as before)
const features = [
  {
    title: 'Academic Excellence',
    icon: (<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 0 6-3 6-7 0 4 3 7 6 7v-5" /></svg>),
    desc: 'Rigorous curriculum designed to nurture critical thinking.'
  },
  {
    title: 'Holistic Development',
    icon: (<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>),
    desc: 'Balanced focus on academics, sports, arts, and character.'
  },
  {
    title: 'Experienced Faculty',
    icon: (<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6" /><polyline points="8.21 13.89 7 22 12 19 17 22 15.79 13.88" /></svg>),
    desc: 'Dedicated teachers with proven track records in education.'
  },
  {
    title: 'Modern Facilities',
    icon: (<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 1-4 4v14a3 3 0 0 1 3-3h7z" /></svg>),
    desc: 'State-of-the-art infrastructure supporting 21st-century learning.'
  }
];

const Features = () => (
  <section className="relative overflow-hidden bg-[#FDFBF7] px-5 py-16 text-center sm:px-8 md:py-24">

    {/* POLISH 1: Background Dot Pattern (Subtle Texture) */}
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.35]"
      style={{
        backgroundImage: 'radial-gradient(#5D1528 0.5px, transparent 0.5px)',
        backgroundSize: '22px 22px'
      }}
    ></div>

    <div className="relative z-10">

      {/* Eyebrow */}
      <span className="animate-on-scroll mb-2 block text-[11px] font-bold uppercase tracking-[0.22em] text-[#C9A227] md:text-xs">
        The TGSE way
      </span>

      {/* Header */}
      <h2 className="animate-on-scroll text-[2rem] font-serif font-bold leading-[1.1] text-[#5D1528] sm:text-3xl md:text-4xl sm:leading-9 md:leading-10">
        Why Choose TGSE?
      </h2>

      {/* POLISH 2: Decorative Divider */}
      <div className="mb-5 mt-3 flex items-center justify-center gap-2">
        <div className="h-px w-10 bg-[#F3D03E] md:w-12"></div>
        <div className="tgse-wiggle h-2 w-2 rotate-45 bg-[#F3D03E]"></div>
        <div className="h-px w-10 bg-[#F3D03E] md:w-12"></div>
      </div>

      <p className="animate-on-scroll mx-auto mb-10 max-w-xl text-[0.95rem] leading-relaxed text-gray-600 sm:text-base md:mb-16 md:max-w-2xl sm:leading-6">
        We provide a nurturing environment where every student can thrive.
      </p>

      {/* Grid: single column on a phone, two on a tablet, four on desktop */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-4 md:gap-8">
        {features.map((item, i) => (
          <div
            key={i}
            style={{ animationDelay: `${0.2 + (i * 0.1)}s` }}
            className="animate-on-scroll group relative flex flex-row items-center gap-4 overflow-hidden rounded-[1.5rem] border border-[#5D1528]/5 bg-white p-5 text-left shadow-[0_6px_20px_rgba(93,21,40,0.06)] transition-all duration-300 hover:-translate-y-2 hover:rotate-[-1deg] hover:shadow-2xl sm:flex-col sm:gap-0 sm:p-7 sm:text-center md:p-8"
          >
            {/* Gold corner dot, a small school-notebook touch */}
            <span className="absolute right-4 top-4 hidden h-1.5 w-1.5 rounded-full bg-[#F3D03E]/80 sm:block"></span>

            {/* A soft gold wash appears on hover */}
            <span className="pointer-events-none absolute inset-x-0 -bottom-16 h-24 bg-[#F3D03E]/15 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"></span>

            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#5D1528]/5 text-[#5D1528] transition-all duration-300 group-hover:-rotate-6 group-hover:bg-[#5D1528] group-hover:text-[#F3D03E] sm:mb-5 sm:h-14 sm:w-14">
              {item.icon}
            </div>

            <div className="relative min-w-0">
              <h3 className="mb-1 font-serif text-[1.05rem] font-bold text-[#5D1528] sm:mb-2 sm:text-lg">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-500 sm:mb-4">
                {item.desc}
              </p>
            </div>

            <div className="absolute bottom-5 hidden items-center justify-center gap-1 text-sm font-bold text-[#C9A227] opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:static sm:mt-auto sm:flex">
              Learn More
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Features;

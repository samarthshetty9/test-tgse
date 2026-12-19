import React from 'react';

const statItems = [
  {
    label: 'Students Enrolled',
    value: '10,000+',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-[18px] w-[18px] md:h-5 md:w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    label: 'Years of Excellence',
    value: '30+',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-[18px] w-[18px] md:h-5 md:w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    label: 'Qualified Teachers',
    value: '50+',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-[18px] w-[18px] md:h-5 md:w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 0 6-3 6-7 0 4 3 7 6 7v-5" />
      </svg>
    ),
  },
  {
    label: 'Pass Rate',
    value: '100%',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-[18px] w-[18px] md:h-5 md:w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="9" r="6" />
        <path d="M8.5 14.5 7 22l5-3 5 3-1.5-7.5" />
      </svg>
    ),
  },
];

const Stats = () => (
  // Floats up (-mt) to bridge the Hero and Features, and stays two-up on a phone
  <div className="relative z-20 mx-auto -mt-8 mb-10 w-full max-w-6xl px-4 sm:px-6 md:-mt-14 md:mb-16">

    <div className="overflow-hidden rounded-[1.75rem] border border-[#F3D03E]/30 bg-[#5D1528] shadow-[0_18px_45px_rgba(93,21,40,0.28)] md:rounded-3xl">

      {/* Hairline gaps between the cells draw the dividers on every breakpoint */}
      <div className="grid grid-cols-2 gap-px bg-[#F3D03E]/20 md:grid-cols-4">

        {statItems.map((stat, i) => (
          <div key={i} className="group relative flex flex-col items-center justify-center overflow-hidden bg-[#5D1528] px-3 py-6 text-center transition-transform duration-300 hover:-translate-y-0.5 md:px-6 md:py-9">

            {/* Tiny gold sparkle, hidden on the smallest screens */}
            <svg className="tgse-float pointer-events-none absolute right-2 top-2 hidden h-3 w-3 text-[#F3D03E]/50 sm:block" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l2.2 6.3L21 10.5l-6.8 2.2L12 19l-2.2-6.3L3 10.5l6.8-2.2z" />
            </svg>

            <span className="mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#F3D03E]/10 text-[#F3D03E] ring-1 ring-[#F3D03E]/25 transition-transform duration-300 group-hover:scale-110 md:mb-3 md:h-11 md:w-11">
              {stat.icon}
            </span>

            <span className="font-serif text-[1.7rem] font-bold leading-none text-[#F3D03E] transition-transform duration-300 group-hover:scale-110 sm:text-4xl md:text-5xl sm:leading-10 md:leading-none">
              {stat.value}
            </span>

            <span className="mt-2 text-[10px] font-bold uppercase leading-tight tracking-[0.12em] text-white/75 transition-colors group-hover:text-white md:text-xs md:tracking-widest md:leading-4">
              {stat.label}
            </span>

          </div>
        ))}

      </div>
    </div>
  </div>
);

export default Stats;

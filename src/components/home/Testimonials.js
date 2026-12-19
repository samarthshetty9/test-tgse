import React from 'react';

const testimonials = [
  {
    name: 'Rajesh Kulkarni',
    role: 'Parent',
    initials: 'RK',
    quote: "TGSE has transformed my child's approach to learning. The teachers are incredibly supportive and the environment fosters genuine curiosity."
  },
  {
    name: 'Vinod K',
    role: 'Parent',
    initials: 'VK',
    quote: "The holistic education approach here has helped my son discover his passion for science while also excelling in sports and arts. We couldn't be happier with his growth."
  },
  {
    name: 'Rajashree Patil',
    role: 'Parent',
    initials: 'RP',
    quote: "We looked at many schools, but TGSE stood out for its values. Seeing my daughter excited to go to school every morning is the best proof."
  }
];

const Testimonials = () => (
  // Background: Cream (#FDFBF7) with a subtle pattern overlay
  <section className="relative overflow-hidden bg-[#FDFBF7] px-5 py-16 sm:px-8 md:py-24">

    {/* Background Pattern: Faint Maroon Dots */}
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.03]"
      style={{
        backgroundImage: 'radial-gradient(#5D1528 1px, transparent 1px)',
        backgroundSize: '28px 28px'
      }}
    ></div>

    <div className="relative z-10 mx-auto mb-10 max-w-3xl text-center md:mb-16">
      <span className="animate-on-scroll mb-2 block text-[11px] font-bold uppercase tracking-[0.22em] text-[#C9A227] md:text-xs">
        From our parents
      </span>
      <h2 className="animate-on-scroll mb-3 font-serif text-[2rem] font-bold leading-[1.1] text-[#5D1528] sm:text-3xl md:text-4xl sm:leading-9 md:leading-10">
        What Our Community Says
      </h2>

      {/* Small gold sparkle pair, a friendly school touch */}
      <div className="mb-4 flex items-center justify-center gap-2">
        <span className="h-1.5 w-1.5 rotate-45 bg-[#F3D03E]"></span>
        <span className="h-2 w-2 rotate-45 bg-[#F3D03E]"></span>
        <span className="h-1.5 w-1.5 rotate-45 bg-[#F3D03E]"></span>
      </div>

      <p className="animate-on-scroll mx-auto max-w-xl text-[0.95rem] leading-relaxed text-gray-600 sm:text-base md:text-lg sm:leading-6 md:leading-7" style={{ animationDelay: '0.1s' }}>
        Hear from parents and students who are proud to be part of the TGSE family.
      </p>
    </div>

    {/* Grid: Changed to 3 columns for better balance */}
    <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3 md:gap-8">
      {testimonials.map((t, i) => (
        <div
          key={i}
          className={`animate-on-scroll group relative rounded-[1.5rem] border border-[#5D1528]/5 bg-white p-6 shadow-[0_6px_20px_rgba(93,21,40,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl sm:p-8 md:p-10 ${i === 1 ? 'md:-mt-3' : ''}`}
          style={{ animationDelay: `${0.2 + (i * 0.1)}s` }}
        >
          {/* Giant Quote Watermark (Absolute Position) */}
          <div className="absolute right-6 top-2 select-none font-serif text-7xl leading-none text-[#F3D03E]/15 transition-colors group-hover:text-[#F3D03E]/25 md:right-8 md:top-4 md:text-9xl md:leading-none">
            "
          </div>

          {/* Gold Stars */}
          <div className="relative z-10 mb-4 flex gap-1 text-base tracking-wide text-[#F3D03E] md:mb-6 md:text-xl">
            {'★★★★★'}
          </div>

          {/* Quote Text */}
          <p className="relative z-10 mb-6 text-[0.98rem] italic leading-relaxed text-gray-700 sm:text-base md:mb-8 md:text-lg sm:leading-6 md:leading-7">
            "{t.quote}"
          </p>

          {/* Profile Section */}
          <div className="relative z-10 flex items-center gap-3 md:gap-4">

            {/* Avatar Placeholder: Circle with Initials */}
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#5D1528] text-sm font-bold text-white shadow-md ring-2 ring-[#F3D03E]/40 md:h-12 md:w-12">
              {t.initials}
            </div>

            <div>
              <h3 className="text-[1.05rem] font-bold leading-tight text-[#5D1528] md:text-lg md:leading-7">
                {t.name}
              </h3>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-wide text-gray-500 md:text-xs">
                {t.role}
              </p>
            </div>
          </div>

        </div>
      ))}
    </div>
  </section>
);

export default Testimonials;

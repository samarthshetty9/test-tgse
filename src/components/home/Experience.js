import React from 'react';
import Image from 'next/image';

const Experience = () => (
  <section className="mx-auto grid max-w-7xl items-center gap-8 overflow-hidden px-5 py-16 sm:px-8 md:grid-cols-2 md:gap-16 md:py-24">

    {/* --- LEFT SIDE: TEXT CONTENT --- */}
    <div className="order-2 md:order-1">
      <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.22em] text-[#C9A227] md:text-xs">
        Inside the classroom
      </span>

      <h2 className="animate-on-scroll mb-4 font-serif text-[2rem] font-bold leading-[1.1] text-[#5D1528] sm:text-3xl md:mb-6 md:text-4xl sm:leading-9 md:leading-10">
        <span className="block">A Complete Educational</span>
        <span className="relative block text-[#C9A227]">
          Experience
          <svg
            className="mt-1 h-2 w-32 text-[#F3D03E] sm:w-40 md:h-2.5 md:w-48"
            viewBox="0 0 200 10" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"
          >
            <path d="M3 7c18-5 36 3 54-1s36 4 54-2 36 4 86-2" />
          </svg>
        </span>
      </h2>

      <p className="animate-on-scroll mb-7 text-[0.98rem] leading-relaxed text-gray-600 sm:text-base md:mb-10 md:text-lg sm:leading-6 md:leading-7" style={{ animationDelay: '0.1s' }}>
        At TGSE, we believe in providing a comprehensive education that prepares students for the challenges of tomorrow, blending academic rigor with character development.
      </p>

      {/* Interactive List */}
      <ul className="space-y-3 md:space-y-4">
        {[
          'Small class sizes for personalized attention',
          'Advanced science and computer labs',
          'Extensive sports and extracurricular programs',
          'Regular parent-teacher communication',
          'Safe and supportive learning environment'
        ].map((text, i) => (
          <li
            key={i}
            className="animate-on-scroll group flex items-start gap-3 text-[0.95rem] font-medium text-gray-700 sm:items-center sm:gap-4 sm:text-base"
            style={{ animationDelay: `${0.2 + (i * 0.05)}s` }}
          >
            {/* Animated Checkbox Circle */}
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#F3D03E]/60 bg-[#F3D03E]/15 transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-[#F3D03E] sm:mt-0 sm:h-8 sm:w-8">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-[#5D1528] transition-colors group-hover:text-white sm:h-4 sm:w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>

            {/* Text shifts right on hover */}
            <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#5D1528]">
              {text}
            </span>
          </li>
        ))}
      </ul>

      <button className="btn-shine mt-8 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#5D1528] px-8 py-3.5 font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:bg-[#4a1120] sm:w-auto sm:px-10 md:mt-12 md:py-4">
        Explore Our Programs
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
      </button>
    </div>

    {/* --- RIGHT SIDE: PHOTO COLLAGE --- */}
    <div className="relative order-1 mt-4 md:order-2 md:mt-0 md:pb-10 md:pr-6">

      {/* 1. The Gold Blob (Back Layer) */}
      <div className="pointer-events-none absolute -right-6 -top-6 h-40 w-40 rounded-full bg-[#F3D03E]/25 blur-3xl md:-right-10 md:-top-10 md:h-64 md:w-64"></div>

      {/* 2. Main photo: the students together */}
      <div className="relative z-10 aspect-[4/3] overflow-hidden rounded-[1.5rem] border-[5px] border-white bg-gray-200 shadow-[0_18px_40px_rgba(93,21,40,0.22)] transition-transform duration-500 hover:scale-[1.01] md:rounded-[1.75rem] md:border-[6px]">
        <Image
          src="/home/students-together.jpg"
          alt="Students of all grades sitting together for a group photo in the school ground"
          fill
          sizes="(max-width: 768px) 100vw, 46vw"
          className="object-cover saturate-[1.06] brightness-[1.02]"
        />

        {/* Gradient Overlay for text readability at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#5D1528]/75 to-transparent opacity-70"></div>

        {/* 3. Floating "Badge" on top of image */}
        <div className="absolute bottom-4 left-4 rounded-xl border-l-4 border-[#F3D03E] bg-white/90 p-3 shadow-lg backdrop-blur-md md:bottom-8 md:left-8 md:p-4">
          <p className="font-serif text-xl font-bold text-[#5D1528] md:text-2xl">25+</p>
          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-600 md:text-xs">Extracurriculars</p>
        </div>
      </div>

      {/* 4. Small overlapping photo: certificate day, a pinned-photo touch */}
      <div className="tgse-sway absolute -bottom-2 right-0 z-20 hidden w-36 rotate-3 overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:block md:-bottom-1 md:-right-2 md:w-44">
        <Image
          src="/home/certificate-day.jpg"
          alt="A teacher handing a certificate to a student at a school ceremony"
          width={900}
          height={1125}
          sizes="(max-width: 640px) 144px, 176px"
          className="aspect-[4/5] w-full object-cover"
        />
      </div>

      {/* 5. Decorative Element (Floating Icon Top Right) */}
      <div className="absolute -right-2 -top-5 z-20 flex h-14 w-14 rotate-12 items-center justify-center rounded-2xl bg-[#5D1528] text-white shadow-xl transition-transform duration-300 hover:rotate-0 md:-right-6 md:-top-6 md:h-20 md:w-20">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 md:h-10 md:w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
      </div>

    </div>
  </section>
);

export default Experience;

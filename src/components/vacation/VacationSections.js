import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import logo from '../../assets/logo.png';
import { GOOGLE_FORM_URL, NAP, vacationFaqs, vacationShortAnswers } from '@/lib/seo';

// Landing page sections for the summer vacation classes page.
// One job: get the registration. The details are captured in the school's own
// Google Form, so every Register button opens that form and there is no form on
// this page.
// Every fact comes from the school's flyer and site; nothing is invented.

const PHONE_DISPLAY = '95910 43381';
const PHONE_TEL = '+919591043381';

const Ornament = () => (
  <div className="flex items-center justify-center gap-2 mb-5">
    <div className="h-[1px] w-10 bg-[#F3D03E]"></div>
    <div className="w-1.5 h-1.5 rotate-45 bg-[#F3D03E]"></div>
    <div className="h-[1px] w-10 bg-[#F3D03E]"></div>
  </div>
);

const Tick = ({ className = 'w-4 h-4 text-[#F3D03E] shrink-0' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
  </svg>
);

const ArrowIcon = ({ className = 'w-5 h-5' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

const PhoneIcon = ({ className = 'w-5 h-5' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Minimal header                                                      */
/* ------------------------------------------------------------------ */

const LandingHeader = () => (
  <header className="sticky top-0 z-50 bg-[#FDFBF7]/95 backdrop-blur border-b border-[#5D1528]/10">
    <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 min-w-0">
        <Image src={logo} alt="The Global School of Excellence" className="h-9 w-auto md:h-11" priority />
        <div className="flex flex-col leading-tight">
          <span className="text-[#5D1528] font-serif font-bold text-xs sm:text-sm md:text-base">The Global School</span>
          <span className="text-[#5D1528] font-serif text-[9px] sm:text-[10px] md:text-xs tracking-wide">of Excellence</span>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <a
          href={'tel:' + PHONE_TEL}
          aria-label={'Call the admissions office on ' + PHONE_DISPLAY}
          className="flex items-center gap-2 text-[#5D1528] font-bold text-sm hover:text-[#8a2340] transition-colors"
        >
          <PhoneIcon className="w-4 h-4" />
          <span className="hidden sm:inline">{PHONE_DISPLAY}</span>
        </a>
        <a
          href={GOOGLE_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#5D1528] text-white text-sm font-bold px-4 py-2.5 rounded-lg hover:bg-[#4a1120] transition-colors"
        >
          Register
        </a>
      </div>
    </div>
  </header>
);

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

const LandingHero = () => (
  <section className="relative bg-gradient-hero overflow-hidden">
    <div className="absolute top-0 left-0 w-72 h-72 bg-[#F3D03E] rounded-full blur-3xl opacity-10 -translate-x-1/2 -translate-y-1/2"></div>
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#F3D03E] rounded-full blur-3xl opacity-10 translate-x-1/3 translate-y-1/3"></div>
    <div
      className="absolute inset-0 opacity-[0.05]"
      style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}
    ></div>

    <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-6 pt-8 pb-10 md:pt-14 md:pb-16">
      <div className="grid md:grid-cols-[1.15fr_0.85fr] gap-8 md:gap-12 items-center">
        <div className="text-center md:text-left">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3.5 py-1.5 backdrop-blur-sm mb-4">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F3D03E] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#F3D03E]"></span>
            </span>
            <span className="text-white text-xs font-medium tracking-wide">
              Summer 2027 &middot; Grade 6 to 10 &middot; Limited seats
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white leading-[1.12] mb-4 drop-shadow-lg sm:leading-10 lg:leading-none">
            Summer vacation classes{' '}
            <span className="text-[#F3D03E]">in Dharwad, for Class 6 to 10</span>
          </h1>

          <p className="text-white/90 text-base md:text-lg font-light leading-relaxed max-w-xl mx-auto md:mx-0 mb-6 md:leading-7">
            45 days that come back as marks, confidence and a real project. Maths, Science and
            English rebuilt, a stage to speak on, and a working AI project your child builds and
            shows you, on the TGSE campus in Dharwad. 2 April to 24 May 2027.
          </p>

          <a
            href={GOOGLE_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#F3D03E] text-[#5D1528] font-bold py-4 px-8 rounded-lg shadow-lg hover:bg-white transition-all duration-300"
          >
            Register your child
            <ArrowIcon />
          </a>

          <ul className="mt-5 flex flex-wrap justify-center md:justify-start gap-x-4 gap-y-1.5 text-white/80 text-xs md:text-sm">
            {['No prior coding needed', 'Small batches', 'School bus transport'].map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <Tick className="w-3.5 h-3.5 text-[#F3D03E] shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative hidden md:block">
          <div className="absolute -inset-3 bg-[#F3D03E]/20 rounded-[2rem] rotate-2"></div>
          <div className="relative w-full h-[420px] rounded-[1.75rem] border-4 border-white/15 shadow-2xl overflow-hidden">
            <Image
              src="/2.jpeg"
              alt="Students presenting the science model they built at TGSE, Dharwad"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-4 left-6 bg-[#FDFBF7] text-[#5D1528] rounded-xl px-4 py-2.5 shadow-xl">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#5D1528]/60">Program dates</p>
            <p className="font-serif font-bold text-base">2 April to 24 May 2027</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* The short answer (what a search snippet or an assistant can quote)  */
/* ------------------------------------------------------------------ */

const ShortAnswer = () => (
  <section className="bg-[#FDFBF7] py-10 md:py-14 px-5 md:px-8">
    <div className="max-w-3xl mx-auto">
      <h2 className="text-center text-2xl md:text-3xl font-serif font-bold text-[#5D1528]">
        Summer vacation classes in Dharwad: the short answer
      </h2>
      <Ornament />

      <dl className="mt-7 bg-white rounded-2xl border border-[#5D1528]/10 p-5 md:p-7 shadow-sm">
        {vacationShortAnswers.map((item) => (
          <div
            key={item.term}
            className="sm:grid sm:grid-cols-[150px_1fr] sm:gap-5 border-b border-[#5D1528]/10 pb-4 mb-4 last:border-0 last:pb-0 last:mb-0"
          >
            <dt className="text-[10px] font-bold uppercase tracking-widest text-[#5D1528]/60 mb-1 sm:mb-0 sm:pt-0.5">
              {item.term}
            </dt>
            <dd className="text-gray-700 leading-relaxed text-sm md:text-base md:leading-6">{item.answer}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* Coaching classes: the phrase parents here actually use              */
/* ------------------------------------------------------------------ */

const coachingPoints = [
  {
    title: 'Subject coaching',
    line: 'Maths, Science and English, taught again from the ground up, with hands-on models instead of notes to memorise.',
  },
  {
    title: 'The parts coaching usually leaves out',
    line: 'Stage speaking, personality development, and a working AI project your child builds and demonstrates.',
  },
  {
    title: 'On a school campus',
    line: 'Classrooms, grounds and school bus transport, with the programme run by the school itself for 45 days.',
  },
];

const CoachingExplainer = () => (
  <section className="bg-white py-10 md:py-14 px-5 md:px-8">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-center text-2xl md:text-3xl font-serif font-bold text-[#5D1528]">
        Summer coaching classes in Dharwad: what that means here
      </h2>
      <Ornament />
      <p className="text-center text-gray-600 max-w-2xl mx-auto text-sm md:text-base md:leading-6">
        Most parents around Dharwad say summer coaching classes. What runs at TGSE for 45 days is
        that, plus the parts a coaching class usually leaves out.
      </p>

      <div className="mt-8 grid sm:grid-cols-3 gap-4">
        {coachingPoints.map((point) => (
          <div key={point.title} className="bg-[#FDFBF7] rounded-2xl border border-[#5D1528]/10 p-5">
            <h3 className="font-serif font-bold text-[#5D1528] text-base mb-2">{point.title}</h3>
            <p className="text-gray-700 text-sm leading-relaxed md:leading-6">{point.line}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-[#5D1528] rounded-2xl p-5 md:p-7 text-white">
        <h3 className="font-serif font-bold text-lg md:text-xl mb-2">Coming from Hubballi</h3>
        <p className="text-white/85 text-sm md:text-base leading-relaxed md:leading-6">
          The campus is at Navalur Bridge in Dharwad, on the Pune to Bengaluru road that links
          Dharwad and Hubballi, so families from Hubballi and the rest of the twin cities are on the
          same road. School bus transport is available, and the admissions office on{' '}
          <a href={'tel:' + PHONE_TEL} className="font-bold text-[#F3D03E] underline decoration-[#F3D03E]/40">
            {PHONE_DISPLAY}
          </a>{' '}
          will tell you the stop nearest you.
        </p>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* What comes home                                                     */
/* ------------------------------------------------------------------ */

const takeHome = [
  {
    title: 'A working prototype',
    line: 'Built by hand, wired up, switched on.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <rect x="4" y="8" width="16" height="12" rx="2" />
        <path d="M12 4v4M8 14h.01M16 14h.01M9 20v2M15 20v2" />
      </svg>
    ),
  },
  {
    title: 'Stage confidence',
    line: 'Practice speaking to a room.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <path d="M12 19v3" />
      </svg>
    ),
  },
  {
    title: 'AI skills',
    line: 'From the basics to a first AI project.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
        <circle cx="12" cy="12" r="3.5" />
      </svg>
    ),
  },
  {
    title: 'A certificate',
    line: 'Handed over on parent demo day.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <circle cx="12" cy="9" r="6" />
        <path d="M9 14.5L8 22l4-2 4 2-1-7.5" />
      </svg>
    ),
  },
];

const TakeHomeStrip = () => (
  <section className="bg-[#5D1528] border-t border-[#F3D03E]/20 py-10 md:py-14 px-5 md:px-8">
    <div className="max-w-6xl mx-auto">
      <p className="text-center text-[11px] font-bold uppercase tracking-[0.2em] text-[#F3D03E] mb-2">
        What your child takes home
      </p>
      <h2 className="text-center text-xl md:text-2xl font-serif font-bold text-white mb-7">
        Four things in hand by 24 May
      </h2>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
        {takeHome.map((item) => (
          <div key={item.title} className="bg-white/5 border border-[#F3D03E]/25 rounded-2xl p-4 md:p-5">
            <div className="w-9 h-9 rounded-full bg-[#F3D03E]/15 text-[#F3D03E] flex items-center justify-center mb-3">
              {item.icon}
            </div>
            <h3 className="font-serif font-bold text-white text-sm md:text-base mb-1">{item.title}</h3>
            <p className="text-white/70 text-xs md:text-sm leading-relaxed md:leading-5">{item.line}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* The three parts                                                     */
/* ------------------------------------------------------------------ */

const journey = [
  {
    no: '01',
    tag: 'First',
    title: 'Strong Subject Foundation',
    pitch: 'The subjects that decide the year, taught again from the ground up.',
    points: ['Maths & Science with hands-on models', 'English reading, grammar and writing', 'Happy Start bridge course'],
    outcome: 'Fewer blank faces when the new syllabus starts.',
  },
  {
    no: '02',
    tag: 'Then',
    title: 'Personality Development',
    pitch: 'A quiet child and a loud one both need the same thing: practice standing up and being heard.',
    points: ['Stage speaking', 'Communication', 'Presentation'],
    outcome: 'Speaks to a room, not at the floor.',
    link: { href: '/personality-development-classes-dharwad', label: 'More on the personality part' },
  },
  {
    no: '03',
    tag: 'Finally',
    title: 'Real-Time Projects & AI',
    pitch: 'They build something that works, then explain it to an audience.',
    points: ['Sensor-based smart bot from scratch', 'AI basics to a first generative AI project', 'Presented on parent demo day'],
    outcome: 'A working prototype with their name on it.',
  },
];

const ProgramJourney = () => (
  <section className="bg-white py-12 md:py-16 px-5 md:px-8">
    <div className="max-w-5xl mx-auto">
      <h2 className="text-center text-2xl md:text-3xl font-serif font-bold text-[#5D1528]">
        Three parts, one summer
      </h2>
      <Ornament />
      <p className="text-center text-gray-600 max-w-xl mx-auto mb-9 text-sm md:text-base">
        First the basics, then the voice, then something real to show for it. All 45 days run on
        the TGSE campus in Dharwad.
      </p>

      <div>
        {journey.map((step, i) => (
          <div key={step.no} className="relative md:pl-20 pb-5 md:pb-7 last:pb-0">
            {i < journey.length - 1 && (
              <span className="hidden md:block absolute left-[26px] top-14 bottom-0 w-px bg-[#5D1528]/15"></span>
            )}
            <span className="hidden md:flex absolute left-0 top-0 h-14 w-14 items-center justify-center rounded-full bg-[#5D1528] text-[#F3D03E] font-serif font-bold text-xl shadow-lg">
              {step.no}
            </span>

            <div className="bg-[#FDFBF7] rounded-2xl border border-[#5D1528]/10 p-5 md:p-6">
              <div className="flex flex-wrap items-center gap-2.5 mb-2">
                <span className="md:hidden flex h-8 w-8 items-center justify-center rounded-full bg-[#5D1528] text-[#F3D03E] font-serif font-bold text-xs">
                  {step.no}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#5D1528] bg-[#F3D03E]/40 px-2.5 py-1 rounded-full">
                  {step.tag}
                </span>
                <h3 className="w-full sm:w-auto text-lg md:text-xl font-serif font-bold text-[#5D1528]">
                  {step.title}
                </h3>
              </div>

              <p className="text-gray-600 leading-relaxed mb-3 text-sm md:text-base md:leading-6">{step.pitch}</p>

              <ul className="flex flex-wrap gap-2 mb-3">
                {step.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-1.5 rounded-2xl bg-white border border-[#5D1528]/10 px-3 py-1.5 text-xs md:text-sm text-[#5D1528]"
                  >
                    <Tick className="w-3 h-3 text-[#F3D03E] shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>

              <p className="flex items-start gap-2 text-sm font-bold text-[#5D1528]">
                <ArrowIcon className="w-4 h-4 mt-0.5 shrink-0 text-[#F3D03E]" />
                {step.outcome}
              </p>
              {step.link && (
                <Link
                  href={step.link.href}
                  className="mt-2 inline-block text-xs md:text-sm font-bold text-[#5D1528] underline underline-offset-4"
                >
                  {step.link.label}
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* Proof + desire                                                      */
/* ------------------------------------------------------------------ */

const photoBand = [
  { src: '/1.jpeg', alt: 'TGSE students with the science model they built', caption: 'Models they build and explain themselves' },
  { src: '/gallery/IMG_20190720_115815.jpg', alt: 'TGSE students at a school event on stage', caption: 'A stage to stand on and speak from' },
];

const PhotoBand = () => (
  <section className="bg-[#FDFBF7] py-8 md:py-10 px-5 md:px-8">
    <div className="max-w-5xl mx-auto grid grid-cols-2 gap-3 md:gap-5">
      {photoBand.map((photo) => (
        <figure key={photo.src} className="relative overflow-hidden rounded-2xl shadow-md">
          <Image
            src={photo.src}
            alt={photo.alt}
            width={900}
            height={675}
            sizes="(max-width: 768px) 50vw, 25vw"
            className="w-full h-[150px] md:h-[230px] object-cover"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#5D1528]/90 to-transparent px-3 pt-8 pb-2.5 text-white text-[11px] md:text-sm font-medium">
            {photo.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  </section>
);

const ProofBand = () => (
  <section className="bg-[#F3D03E] px-5 md:px-8 py-9 md:py-12">
    <div className="max-w-5xl mx-auto text-center">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#5D1528]/70 mb-2">Limited seats</p>
      <h2 className="text-xl md:text-3xl font-serif font-bold text-[#5D1528] leading-tight md:leading-9">
        Small batches fill early. Put your child&apos;s name down.
      </h2>

      <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[#5D1528]/90 text-xs md:text-sm">
        {[
          'Under The Global School of Excellence',
          '30+ years of teaching',
          'Small batches',
          'Safe campus',
          'School bus transport',
          'Certificate and parent demo day',
        ].map((item) => (
          <li key={item} className="flex items-center gap-1.5">
            <Tick className="w-3.5 h-3.5 text-[#5D1528] shrink-0" />
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
        <a
          href={GOOGLE_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-[#5D1528] text-white font-bold py-3.5 px-7 rounded-lg shadow-lg hover:bg-[#4a1120] transition-colors"
        >
          Register your child
          <ArrowIcon />
        </a>
        <a
          href={'tel:' + PHONE_TEL}
          className="inline-flex items-center justify-center gap-2 bg-white/70 border border-[#5D1528]/20 text-[#5D1528] font-bold py-3.5 px-7 rounded-lg hover:bg-white transition-colors"
        >
          <PhoneIcon />
          {PHONE_DISPLAY}
        </a>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* Registration                                                        */
/* ------------------------------------------------------------------ */

const EnquirySection = () => (
  <section id="register" className="bg-[#FDFBF7] py-12 md:py-16 px-5 md:px-8 scroll-mt-20">
    <div className="max-w-3xl mx-auto">
      <h2 className="text-center text-2xl md:text-3xl font-serif font-bold text-[#5D1528]">
        Register your child
      </h2>
      <Ornament />
      <p className="text-center text-gray-600 max-w-xl mx-auto mb-7 text-sm md:text-base">
        The registration form is the school&apos;s own Google Form. Fill it once and the admissions
        office has your details and calls you about seats, timings and fee.
      </p>

      <div className="bg-white rounded-3xl border border-[#5D1528]/10 shadow-xl p-6 md:p-9 text-center">
        <a
          href={GOOGLE_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#5D1528] text-white font-bold py-4 px-8 rounded-lg shadow-lg hover:bg-[#4a1120] transition-colors"
        >
          Open the enquiry form
          <ArrowIcon />
        </a>
        <p className="mt-4 text-sm text-gray-600">
          It opens in Google Forms in a new tab. Prefer to talk? Call or WhatsApp{' '}
          <a href={'tel:' + PHONE_TEL} className="font-bold text-[#5D1528] hover:underline">
            {PHONE_DISPLAY}
          </a>
          .
        </p>
      </div>

      <p className="text-center text-xs text-gray-500 mt-5">
        Grades 6 to 10 &middot; 2 April to 24 May 2027 &middot; 45 days &middot; {NAP.street},{' '}
        {NAP.city} {NAP.postalCode}
      </p>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

const faqs = vacationFaqs;

const VacationFaq = () => (
  <section className="bg-white py-12 md:py-16 px-5 md:px-8">
    <div className="max-w-2xl mx-auto">
      <h2 className="text-center text-2xl md:text-3xl font-serif font-bold text-[#5D1528]">
        Questions parents ask about vacation classes in Dharwad
      </h2>
      <Ornament />

      <div className="mt-7 divide-y divide-[#5D1528]/10 border-y border-[#5D1528]/10">
        {faqs.map((faq) => (
          <details key={faq.q} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-bold text-[#5D1528]">
              <span className="text-sm md:text-base">{faq.q}</span>
              <span className="shrink-0 w-7 h-7 rounded-full bg-[#5D1528]/5 text-[#5D1528] flex items-center justify-center group-open:bg-[#F3D03E] group-open:rotate-45 transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </summary>
            <p className="pb-4 pr-8 text-sm md:text-base text-gray-600 leading-relaxed md:leading-6">{faq.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* Final CTA                                                           */
/* ------------------------------------------------------------------ */

const FinalCta = () => (
  <section className="bg-[#5D1528] py-12 md:py-16 px-5 md:px-8 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-72 h-72 bg-[#F3D03E] rounded-full blur-3xl opacity-10 translate-x-1/3 -translate-y-1/3"></div>
    <div className="relative z-10 max-w-3xl mx-auto text-center">
      <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-3">
        45 days, 2 April to 24 May 2027.
      </h2>
      <p className="text-white/80 mb-6">
        One summer that comes back as marks, confidence and a project they built.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <a
          href={GOOGLE_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-[#F3D03E] text-[#5D1528] font-bold py-3.5 px-7 rounded-lg shadow-lg hover:bg-white transition-colors"
        >
          Register your child
          <ArrowIcon />
        </a>
        <a
          href={'tel:' + PHONE_TEL}
          className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/30 text-white font-bold py-3.5 px-7 rounded-lg hover:bg-white/20 transition-colors"
        >
          <PhoneIcon />
          Call {PHONE_DISPLAY}
        </a>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* Slim footer                                                         */
/* ------------------------------------------------------------------ */

const LandingFooter = () => (
  <footer className="bg-[#4a1120] text-white/70 px-5 md:px-8 pt-8 pb-24 md:pb-8">
    <div className="max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm">
        <p className="leading-relaxed">
          {NAP.name}
          <br />
          {NAP.street}, {NAP.city} {NAP.postalCode}, {NAP.region}
        </p>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-5">
          <a href={'tel:' + PHONE_TEL} className="hover:text-white transition-colors">
            {PHONE_DISPLAY}
          </a>
          <a href="mailto:principal@tgse.org.in" className="hover:text-white transition-colors">
            principal@tgse.org.in
          </a>
        </div>
      </div>

      <p className="mt-5 pt-4 border-t border-white/10 text-xs text-white/60 flex flex-wrap gap-x-4 gap-y-1.5">
        <Link href="/summer-classes-fees-and-dates" className="hover:text-white transition-colors">
          Fees, timings and dates
        </Link>
        <Link href="/summer-ai-and-robotics-classes" className="hover:text-white transition-colors">
          AI and robotics classes
        </Link>
        <Link href="/gallery" className="hover:text-white transition-colors">
          Campus photos
        </Link>
        <Link href="/admissions" className="hover:text-white transition-colors">
          School admissions
        </Link>
        <Link href="/courses" className="hover:text-white transition-colors">
          Courses
        </Link>
        <Link href="/admission-faqs" className="hover:text-white transition-colors">
          Admission FAQs
        </Link>
      </p>
    </div>
  </footer>
);

/* ------------------------------------------------------------------ */
/* Sticky mobile CTA                                                   */
/* ------------------------------------------------------------------ */

const MobileCtaBar = () => (
  <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#FDFBF7]/95 backdrop-blur border-t border-[#5D1528]/10 px-3 py-2.5 shadow-[0_-6px_20px_rgba(93,21,40,0.12)]">
    <div className="flex gap-2">
      <a href={GOOGLE_FORM_URL}
          target="_blank"
          rel="noopener noreferrer" className="flex-1 bg-[#5D1528] text-white text-sm font-bold py-3 rounded-lg text-center">
        Register
      </a>
      <a href={'tel:' + PHONE_TEL} className="flex-1 bg-[#F3D03E] text-[#5D1528] text-sm font-bold py-3 rounded-lg text-center">
        Call {PHONE_DISPLAY}
      </a>
    </div>
  </div>
);

export {
  LandingHeader,
  LandingHero,
  ShortAnswer,
  CoachingExplainer,
  TakeHomeStrip,
  ProgramJourney,
  PhotoBand,
  ProofBand,
  EnquirySection,
  VacationFaq,
  FinalCta,
  LandingFooter,
  MobileCtaBar,
};


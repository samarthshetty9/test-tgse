import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/home/Hero';
import Stats from '@/components/home/Stats';
import VacationBanner from '@/components/vacation/VacationBanner';
import Features from '@/components/home/Features';
import Experience from '@/components/home/Experience';
import Testimonials from '@/components/home/Testimonials';
import CTASection from '@/components/home/CTASection';
import Footer from '@/components/layout/Footer';
import { pageMetadata } from '@/lib/seo';

const moments = [
  {
    src: '/home/campus-entrance.jpg',
    alt: 'Students and teachers at the flag hoisting in front of the TGSE entrance',
    tilt: 'sm:-rotate-2',
    wide: true,
  },
  {
    src: '/home/celebration.jpg',
    alt: 'Students in festive clothes celebrating with confetti in the school ground',
    tilt: 'sm:rotate-1',
    wide: false,
  },
  {
    src: '/home/festive-day.jpg',
    alt: 'Children in colourful festive dress walking across the school ground',
    tilt: 'sm:-rotate-1',
    wide: false,
  },
];

function MomentsStrip() {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-14 sm:px-8 md:py-20">
      <div className="mx-auto max-w-6xl">

        <div className="mb-7 text-center md:mb-10">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C9A227] md:text-xs">
            Life at TGSE
          </span>
          <h3 className="mt-2 font-serif text-[1.9rem] font-bold leading-tight text-[#5D1528] sm:text-3xl md:text-4xl">
            Little moments from our campus
          </h3>
          <Link
            href="/gallery"
            className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#5D1528] underline decoration-[#F3D03E] decoration-2 underline-offset-4 transition-colors hover:text-[#C9A227]"
          >
            See the gallery
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 md:gap-6">
          {moments.map((m) => (
            <figure
              key={m.src}
              className={`${m.wide ? 'col-span-2 sm:col-span-1' : ''} ${m.tilt} overflow-hidden rounded-[1.25rem] border-[5px] border-white bg-white shadow-[0_12px_30px_rgba(93,21,40,0.14)] transition-transform duration-300 hover:rotate-0 hover:scale-[1.02] sm:border-[6px]`}
            >
              <img
                src={m.src}
                alt={m.alt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </figure>
          ))}
        </div>

      </div>
    </section>
  );
}

export const metadata = pageMetadata({
  title: 'The Global School of Excellence, Dharwad | Summer Vacation Classes 2027',
  description:
    'The Global School of Excellence, Dharwad: summer vacation classes for Grade 6 to 10 from 2 April to 24 May 2027, and a Karnataka State Board school for Grade 1 to 10.',
  path: '/',
  image: '/gallery/complete.jpeg',
  imageAlt: 'Students at The Global School of Excellence, Dharwad',
});

const moments = [
  {
    src: '/home/campus-entrance.jpg',
    alt: 'Students and teachers at the flag hoisting in front of the TGSE entrance',
    tilt: 'sm:-rotate-2',
    wide: true,
  },
  {
    src: '/home/celebration.jpg',
    alt: 'Students in festive clothes celebrating with confetti in the school ground',
    tilt: 'sm:rotate-1',
    wide: false,
  },
  {
    src: '/home/festive-day.jpg',
    alt: 'Children in colourful festive dress walking across the school ground',
    tilt: 'sm:-rotate-1',
    wide: false,
  },
];

function MomentsStrip() {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-14 sm:px-8 md:py-20">
      <div className="mx-auto max-w-6xl">

        <div className="mb-7 text-center md:mb-10">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C9A227] md:text-xs">
            Life at TGSE
          </span>
          <h3 className="mt-2 font-serif text-[1.9rem] font-bold leading-tight text-[#5D1528] sm:text-3xl md:text-4xl">
            Little moments from our campus
          </h3>
          <Link
            href="/gallery"
            className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#5D1528] underline decoration-[#F3D03E] decoration-2 underline-offset-4 transition-colors hover:text-[#C9A227]"
          >
            See the gallery
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 md:gap-6">
          {moments.map((m) => (
            <figure
              key={m.src}
              className={`${m.wide ? 'col-span-2 sm:col-span-1' : ''} ${m.tilt} overflow-hidden rounded-[1.25rem] border-[5px] border-white bg-white shadow-[0_12px_30px_rgba(93,21,40,0.14)] transition-transform duration-300 hover:rotate-0 hover:scale-[1.02] sm:border-[6px]`}
            >
              <img
                src={m.src}
                alt={m.alt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </figure>
          ))}
        </div>

      </div>
    </section>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen font-sans text-gray-800 bg-white flex flex-col overflow-x-hidden">
      {/* Small motion helpers used by the home page doodles. Tailwind comes from
          the CDN, so the keyframes live here rather than in a config file. */}
      <style>{`
        @keyframes tgse-float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(4deg); }
        }
        @keyframes tgse-float-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-14px); }
        }
        @keyframes tgse-wiggle {
          0%, 100% { transform: rotate(-4deg); }
          50% { transform: rotate(4deg); }
        }
        @keyframes tgse-sway {
          0%, 100% { transform: rotate(-2deg); }
          50% { transform: rotate(2deg); }
        }
        .tgse-float { animation: tgse-float 7s ease-in-out infinite; }
        .tgse-float-slow { animation: tgse-float-slow 9s ease-in-out infinite; }
        .tgse-wiggle { animation: tgse-wiggle 6s ease-in-out infinite; }
        .tgse-sway { animation: tgse-sway 5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .tgse-float, .tgse-float-slow, .tgse-wiggle, .tgse-sway { animation: none; }
        }
      `}</style>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <VacationBanner />
        <Features />
        <Stats />
        <Experience />
        <MomentsStrip />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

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

export const metadata = pageMetadata({
  title: 'The Global School of Excellence, Dharwad | Summer Vacation Classes 2027',
  description:
    'The Global School of Excellence, Dharwad: summer vacation classes for Grade 6 to 10 from 2 April to 24 May 2027, and a Karnataka State Board school for Grade 1 to 10.',
  path: '/',
  image: '/gallery/complete.jpeg',
  imageAlt: 'Students at The Global School of Excellence, Dharwad',
});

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
        .tgse-float { animation: tgse-float 7s ease-in-out infinite; }
        .tgse-float-slow { animation: tgse-float-slow 9s ease-in-out infinite; }
        .tgse-wiggle { animation: tgse-wiggle 6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .tgse-float, .tgse-float-slow, .tgse-wiggle { animation: none; }
        }
      `}</style>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <VacationBanner />
        <Features />
        <Stats />
        <Experience />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

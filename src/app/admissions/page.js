import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Admissions from '@/components/admissions/Admissions';
import PageHero from '@/components/shared/PageHero';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'School Admissions 2026-27 in Dharwad | TGSE',
  description:
    'Admissions for 2026-27 at The Global School of Excellence, Dharwad: the application process, key dates and how to visit the campus. Summer vacation classes for Class 6 to 10 run from 2 April 2027.',
  path: '/admissions',
  imageAlt: 'The Global School of Excellence campus, Dharwad',
});

export default function AdmissionsPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow pt-20">
                <PageHero
                    title="Join Our"
                    highlight="Family"
                    subtitle="We welcome students from diverse backgrounds who are curious, passionate, and ready to make a difference. Our admissions process is designed to identify students who will thrive in our dynamic learning environment."
                >
                    <Link href="/contact" className="bg-[#F3D03E] text-[#5D1528] font-bold py-3 px-8 rounded shadow-lg hover:bg-white hover:scale-105 transition-all duration-300 flex items-center gap-2">
                        Start your Application
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </Link>
                </PageHero>
                <section className="bg-[#5D1528] px-6 md:px-8 py-8 md:py-10">
                    <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-5 text-center md:text-left">
                        <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F3D03E] mb-2">Summer 2027</p>
                            <h2 className="text-xl md:text-2xl font-serif font-bold text-white leading-snug md:leading-8">
                                Summer vacation classes in Dharwad, Class 6 to 10
                            </h2>
                            <p className="text-white/75 text-sm mt-1">
                                45 days from 2 April to 24 May 2027, on the TGSE campus. Seats are limited.
                            </p>
                        </div>
                        <Link
                            href="/vacation-classes"
                            className="shrink-0 bg-[#F3D03E] text-[#5D1528] font-bold py-3 px-7 rounded shadow-lg hover:bg-white transition-colors duration-300"
                        >
                            See the summer vacation classes
                        </Link>
                    </div>
                </section>
                <Admissions />
            </main>
            <Footer />
        </div>
    );
}

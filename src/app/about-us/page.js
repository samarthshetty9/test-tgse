import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AboutUs from '@/components/about/AboutUs';
import PageHero from '@/components/shared/PageHero';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'About TGSE, Dharwad | The Global School of Excellence',
  description:
    'About The Global School of Excellence, Dharwad: part of Excellent Group of Institutions, teaching Grade 1 to 10 on the Karnataka State Board with small classes.',
  path: '/about-us',
  imageAlt: 'The Global School of Excellence, Dharwad',
});

export default function AboutPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow pt-20">
                <PageHero
                    title="About"
                    highlight="Us"
                    subtitle="Founded in 1996, Excellent Group of Institutions began with a clear vision to make quality education accessible while nurturing discipline and academic excellence. Guided by this purpose, the institution has steadily grown over the years, adapting to modern learning needs and continuing to thrive as a trusted name in Karnataka's educational landscape."
                />
                <AboutUs />
            </main>
            <Footer />
        </div>
    );
}

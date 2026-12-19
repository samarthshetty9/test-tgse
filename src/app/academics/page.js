import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Academics from '@/components/academics/Academics';
import PageHero from '@/components/shared/PageHero';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Academics and Curriculum | TGSE, Dharwad',
  description:
    'The academic programme at TGSE, Dharwad: Karnataka State Board curriculum for Grade 1 to 10, science and computer labs, and co-curricular learning.',
  path: '/academics',
  imageAlt: 'Classrooms and labs at The Global School of Excellence, Dharwad',
});

export default function AcademicsPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow pt-20">
                <PageHero
                    title="Our"
                    highlight="Curriculum"
                    subtitle="We offer a robust academic program integrated with co-curricular activities to ensure holistic development. From early years to high school, our students are challenged to think critically and creatively."
                />
                <Academics />
            </main>
            <Footer />
        </div>
    );
}

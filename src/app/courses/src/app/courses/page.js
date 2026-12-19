import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/shared/PageHero';
import { pageMetadata, NAP } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Courses at TGSE, Dharwad | Grade 1 to 10 and Summer 2027',
  description:
    'The courses at The Global School of Excellence, Dharwad: Karnataka State Board classes for Grade 1 to 10, and the 45-day summer course for Class 6 to 10 from 2 April to 24 May 2027 with AI and robotics.',
  path: '/courses',
  imageAlt: 'Classrooms at The Global School of Excellence, Dharwad',
});

const schoolStages = [
  {
    title: 'Primary, Grade 1 to 5',
    subjects: [
      'English language',
      'Mathematics',
      'Science',
      'Social studies',
      'Foundational course',
      'Co-curricular',
      'Sainik School preparation',
      'Navodaya preparation',
    ],
  },
  {
    title: 'High school, Grade 6 to 8',
    subjects: [
      'Mathematics',
      'Science',
      'Social science',
      'English',
      'Computer science',
      'Life skills',
      'NEET foundation',
      'JEE foundation',
    ],
  },
];

const summerParts = [
  {
    title: 'Strong subject foundation',
    line: 'Maths and Science rebuilt with hands-on models, and English reading, grammar and writing, taught again from the ground up.',
  },
  {
    title: 'Personality development',
    line: 'Stage speaking, communication and presentation, so a child can stand up and be heard.',
  },
  {
    title: 'Real-time projects with AI',
    line: 'A sensor-based smart bot and a first generative AI project, built by the child and shown to parents on demo day.',
  },
];

export default function CoursesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-20">
        <PageHero
          title="Our"
          highlight="Courses"
          subtitle="Two things run at TGSE: the school itself, Grade 1 to 10 on the Karnataka State Board, and the 45-day summer course for Class 6 to 10 that runs from 2 April to 24 May 2027."
        />

        {/* School courses */}
        <section className="py-16 md:py-20 bg-white px-6 md:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-center text-2xl md:text-3xl font-serif font-bold text-[#5D1528]">
              School courses, Grade 1 to 10
            </h2>
            <p className="text-center text-gray-600 max-w-2xl mx-auto mt-3 text-sm md:text-base md:leading-6">
              The school follows the Karnataka State Board curriculum from Grade 1 to Grade 10.
              These are the subjects and programmes the school lists for each stage.
            </p>

            <div className="mt-10 grid md:grid-cols-2 gap-6">
              {schoolStages.map((stage) => (
                <div key={stage.title} className="bg-[#FDFBF7] rounded-2xl border border-[#5D1528]/10 p-6 md:p-7">
                  <h3 className="text-lg md:text-xl font-serif font-bold text-[#5D1528] mb-4">{stage.title}</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {stage.subjects.map((subject) => (
                      <li key={subject} className="flex items-start gap-2 text-sm text-gray-700">
                        <span className="mt-1.5 h-1.5 w-1.5 rotate-45 bg-[#F3D03E] shrink-0"></span>
                        {subject}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <p className="text-center text-gray-600 text-sm mt-8">
              For the curriculum in detail, see{' '}
              <Link href="/academics" className="text-[#5D1528] font-bold underline decoration-[#F3D03E]">
                academics and curriculum
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Summer course */}
        <section className="py-16 md:py-20 bg-[#FDFBF7] px-6 md:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-center text-2xl md:text-3xl font-serif font-bold text-[#5D1528]">
              Summer course 2027, Class 6 to 10
            </h2>
            <p className="text-center text-gray-600 max-w-2xl mx-auto mt-3 text-sm md:text-base md:leading-6">
              Forty-five days, from 2 April to 24 May 2027, on the TGSE campus in Dharwad. Three
              parts run through it, and every child leaves with something they built.
            </p>

            <div className="mt-10 grid sm:grid-cols-3 gap-4">
              {summerParts.map((part, i) => (
                <div key={part.title} className="bg-white rounded-2xl border border-[#5D1528]/10 p-5 md:p-6">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#5D1528] text-[#F3D03E] font-serif font-bold text-sm mb-3">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-serif font-bold text-[#5D1528] text-base mb-2">{part.title}</h3>
                  <p className="text-gray-700 text-sm leading-relaxed md:leading-6">{part.line}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-[#5D1528] rounded-2xl p-6 md:p-8 text-white">
              <h3 className="font-serif font-bold text-lg md:text-xl mb-2">The AI and robotics option</h3>
              <p className="text-white/85 text-sm md:text-base leading-relaxed md:leading-6">
                The project work is the part of the summer course that is not textbook revision: a
                sensor-based smart bot and a first generative AI project, built by the child. No
                prior coding is needed.{' '}
                <Link href="/summer-ai-and-robotics-classes" className="font-bold text-[#F3D03E] underline decoration-[#F3D03E]/40">
                  What the AI and robotics classes cover
                </Link>
                .
              </p>
            </div>

            <div className="mt-6 grid sm:grid-cols-3 gap-4 text-center">
              <div className="bg-white rounded-xl border border-[#5D1528]/10 p-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#5D1528]/60 mb-1">Dates</p>
                <p className="text-sm text-gray-700">2 April to 24 May 2027, 45 days</p>
              </div>
              <div className="bg-white rounded-xl border border-[#5D1528]/10 p-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#5D1528]/60 mb-1">Where</p>
                <p className="text-sm text-gray-700">{NAP.city}, {NAP.postalCode}</p>
              </div>
              <div className="bg-white rounded-xl border border-[#5D1528]/10 p-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#5D1528]/60 mb-1">Fee and timings</p>
                <p className="text-sm text-gray-700">On call: {NAP.admissionsPhoneDisplay}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/vacation-classes" className="bg-[#5D1528] text-white font-bold py-3 px-7 rounded-lg hover:bg-[#4a1120] transition-colors">
                Summer classes in detail
              </Link>
              <Link href="/summer-classes-fees-and-dates" className="bg-white text-[#5D1528] font-bold py-3 px-7 rounded-lg border border-[#5D1528]/20 hover:border-[#5D1528] transition-colors">
                Fees and dates
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

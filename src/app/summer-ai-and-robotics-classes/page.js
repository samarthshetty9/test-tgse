import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/shared/PageHero';
import { NAP, pageMetadata } from '@/lib/seo';

// The part of the summer programme that is not subject coaching: the project
// and AI work. Targets how parents search for coding classes for school kids,
// with only the facts the school gave us.

export const metadata = pageMetadata({
  title: 'AI and Robotics Summer Classes for School Students in Dharwad | TGSE',
  description:
    'Summer classes in Dharwad where Class 6 to 10 students build a sensor-based smart bot and a first generative AI project, with no coding experience needed. 2 April to 24 May 2027 at TGSE.',
  path: '/summer-ai-and-robotics-classes',
  image: '/1.jpeg',
  imageAlt: 'Students with the science model they built at TGSE, Dharwad',
});

const build = [
  {
    title: 'A sensor-based smart bot, built from scratch',
    line: 'They wire it, they code it, and it works. Nothing is assembled for them.',
  },
  {
    title: 'AI from the basics to a first generative AI project',
    line: 'Starting from what AI actually is, ending with something they made and can explain.',
  },
  {
    title: 'One industrial tour',
    line: 'A day out seeing how real work gets done, away from the classroom.',
  },
  {
    title: 'Parent demo day',
    line: 'They present the prototype and the project to an audience, and take home a certificate.',
  },
];

const faqs = [
  {
    q: 'Does my child need coding experience?',
    a: 'No. No prior coding is needed. The project and AI work starts from the basics, and students going into Class 6 are as welcome as students going into Class 10.',
  },
  {
    q: 'What exactly does my child build?',
    a: 'A sensor-based smart bot they build from scratch, and a first generative AI project. Both are presented on parent demo day.',
  },
  {
    q: 'Is this only coding, or are subjects included?',
    a: 'It is part of the 45-day summer programme, not a separate course. The same 45 days rebuild Maths, Science and English, add personality development, and include the project and AI work.',
  },
  {
    q: 'Who teaches it, and where?',
    a: `TGSE teachers run the programme on the school campus at ${NAP.street}, ${NAP.city} ${NAP.postalCode}. School bus transport is available.`,
  },
  {
    q: 'When does it run and what does it cost?',
    a: `From 2 April to 24 May 2027, 45 days in all. The fee and the batch timings are given by the admissions office on ${NAP.admissionsPhoneDisplay}.`,
  },
];

export default function AiAndRoboticsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-20">
        <PageHero
          title="AI and robotics summer classes"
          highlight="for school students in Dharwad"
          subtitle="The project part of TGSE's 45-day summer programme: Class 6 to 10 students build a sensor-based smart bot and a first generative AI project, with no coding experience needed."
        />

        <section className="bg-[#FDFBF7] py-12 md:py-16 px-5 md:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#5D1528]">
              What students build in the 45 days
            </h2>
            <div className="mt-6 space-y-4">
              {build.map((item) => (
                <div key={item.title} className="bg-white rounded-2xl border border-[#5D1528]/10 p-5 shadow-sm">
                  <h3 className="font-serif font-bold text-[#5D1528] text-base md:text-lg">{item.title}</h3>
                  <p className="text-sm md:text-base text-gray-600 leading-relaxed mt-1 md:leading-6">{item.line}</p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-gray-700 leading-relaxed">
              The project work runs inside the same 45 days as the subjects, from 2 April to 24 May
              2027, on the TGSE campus in Dharwad. Students going into Class 6, 7, 8, 9 and 10 join
              the same programme, and no prior coding is needed.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="/vacation-classes"
                className="inline-flex items-center justify-center gap-2 bg-[#5D1528] text-white font-bold py-3.5 px-7 rounded-lg hover:bg-[#4a1120] transition-colors"
              >
                See the full summer programme
              </Link>
              <a
                href={`tel:${NAP.admissionsPhoneE164}`}
                className="inline-flex items-center justify-center gap-2 bg-[#F3D03E] text-[#5D1528] font-bold py-3.5 px-7 rounded-lg hover:bg-white transition-colors"
              >
                Call {NAP.admissionsPhoneDisplay}
              </a>
            </div>
          </div>
        </section>

        <section className="bg-white py-12 md:py-16 px-5 md:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#5D1528]">
              Questions parents ask about the AI and project work
            </h2>
            <div className="mt-6 divide-y divide-[#5D1528]/10 border-y border-[#5D1528]/10">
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

            <p className="mt-8 text-sm text-gray-600 leading-relaxed">
              Also useful: <Link href="/summer-classes-fees-and-dates" className="underline underline-offset-4 text-[#5D1528]">summer class fees, timings and dates</Link>,{' '}
              <Link href="/gallery" className="underline underline-offset-4 text-[#5D1528]">photos from the campus</Link>, or{' '}
              <Link href="/admissions" className="underline underline-offset-4 text-[#5D1528]">school admissions</Link>.
            </p>
          </div>
        </section>
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            '@id': 'https://tgse.org.in/summer-ai-and-robotics-classes#faq',
            mainEntity: faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.q,
              acceptedAnswer: { '@type': 'Answer', text: faq.a },
            })),
          }),
        }}
      />
    </div>
  );
}

import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/shared/PageHero';
import { NAP, pageMetadata } from '@/lib/seo';

// The personality part of the summer programme. Targets how parents search for
// personality development and confidence classes for school children in
// Dharwad, using only what the school publishes: stage speaking, communication
// and presentation, inside the 45-day summer programme.

export const metadata = pageMetadata({
  title: 'Personality Development for School Children in Dharwad | TGSE',
  description:
    'Personality development in Dharwad for Class 6 to 10: stage speaking, communication and presentation inside TGSE 45-day summer programme, 2 April to 24 May 2027.',
  path: '/personality-development-classes-dharwad',
  image: '/2.jpeg',
  imageAlt: 'Students presenting on stage at TGSE, Dharwad',
});

const parts = [
  {
    title: 'Stage speaking',
    line: 'Standing in front of the room and being heard, practised again and again until it stops being frightening.',
  },
  {
    title: 'Communication',
    line: 'Saying what they mean, clearly enough for the person listening to follow it.',
  },
  {
    title: 'Presentation',
    line: 'Putting work in front of an audience and explaining it, which is what parent demo day asks of every student.',
  },
];

const faqs = [
  {
    q: 'Is there a separate personality development class?',
    a: 'No. Personality development is one of the three parts of TGSE 45-day summer programme for Class 6 to 10, alongside the subject foundation and the project and AI work. The school does not publish a separate personality-only course or a separate fee for it.',
  },
  {
    q: 'Which children can join?',
    a: 'Students going into Class 6, 7, 8, 9 or 10. The programme is open to that age group, not only to children already studying at TGSE.',
  },
  {
    q: 'What does my child actually do in this part?',
    a: 'Stage speaking, communication and presentation. The programme ends with parent demo day, where students present their work to an audience and take home a certificate.',
  },
  {
    q: 'When does it run, and for how long?',
    a: 'The programme runs for 45 days, from 2 April to 24 May 2027. The personality part is one of the three parts of those 45 days; the daily timetable is given by the admissions office on ' + '95910 43381.',
  },
  {
    q: 'What does it cost, and where is it held?',
    a: `The fee and the batch timings are given by the admissions office on ${NAP.admissionsPhoneDisplay}. The programme runs on the TGSE campus at ${NAP.street}, ${NAP.city} ${NAP.postalCode}, and school bus transport is available.`,
  },
];

export default function PersonalityDevelopmentPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-20">
        <PageHero
          title="Personality development"
          highlight="for school children in Dharwad"
          subtitle="Stage speaking, communication and presentation, taught inside TGSE 45-day summer programme for Class 6 to 10, from 2 April to 24 May 2027."
        />

        <section className="bg-[#FDFBF7] py-12 md:py-16 px-5 md:px-8">
          <div className="max-w-3xl mx-auto">
            <p className="text-gray-700 leading-relaxed">
              TGSE runs personality development for school children in Dharwad as one of the three
              parts of its 45-day summer programme for Class 6 to 10. It is not a separate evening
              class: the same 45 days rebuild Maths, Science and English, add this personality part,
              and include the project and AI work. The personality part is stage speaking,
              communication and presentation, practised in small batches until a child can stand up
              and be heard.
            </p>

            <h2 className="mt-10 text-2xl md:text-3xl font-serif font-bold text-[#5D1528]">
              What the personality part covers
            </h2>
            <div className="mt-6 space-y-4">
              {parts.map((item) => (
                <div key={item.title} className="bg-white rounded-2xl border border-[#5D1528]/10 p-5 shadow-sm">
                  <h3 className="font-serif font-bold text-[#5D1528] text-base md:text-lg">{item.title}</h3>
                  <p className="text-sm md:text-base text-gray-600 leading-relaxed mt-1 md:leading-6">{item.line}</p>
                </div>
              ))}
            </div>

            <h2 className="mt-10 text-2xl md:text-3xl font-serif font-bold text-[#5D1528]">
              How it fits into the 45 days
            </h2>
            <p className="mt-4 text-gray-700 leading-relaxed">
              The programme runs from 2 April to 24 May 2027 at the TGSE campus in Dharwad, in small
              batches, with school bus transport available. It ends with parent demo day, where
              students present what they built and what they practised to an audience, and take home
              a certificate.
            </p>
            <p className="mt-4 text-gray-700 leading-relaxed">
              Parents sometimes search for life skills or confidence classes for school children. What
              the school publishes is this personality part of the summer programme: speaking,
              communication and presentation. Where a detail is not published, such as the daily
              timetable or the fee, the school gives it on the phone rather than on the website.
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
              Questions parents ask about the personality part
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
              Also useful: <Link href="/vacation-classes" className="underline underline-offset-4 text-[#5D1528]">the full summer programme</Link>,{' '}
              <Link href="/summer-classes-fees-and-dates" className="underline underline-offset-4 text-[#5D1528]">summer class fees, timings and dates</Link>,{' '}
              <Link href="/summer-ai-and-robotics-classes" className="underline underline-offset-4 text-[#5D1528]">the AI and robotics project work</Link>, or{' '}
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
            '@id': 'https://tgse.org.in/personality-development-classes-dharwad#faq',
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

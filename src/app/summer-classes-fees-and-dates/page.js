import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/shared/PageHero';
import { NAP, pageMetadata } from '@/lib/seo';

// Answers the fees, timings and dates question in plain sentences. The school
// does not publish a fee, so the page says so and gives the way to get one.

export const metadata = pageMetadata({
  title: 'Summer Classes in Dharwad: Fees, Timings and Dates | TGSE',
  description:
    'What the 2027 summer classes in Dharwad cost, when they run and how to get the fee: 45 days from 2 April to 24 May 2027 at TGSE for Class 6 to 10. Fees and timings are given by the admissions office.',
  path: '/summer-classes-fees-and-dates',
});

const answers = [
  {
    term: 'When it runs',
    answer:
      'The summer classes run from 2 April to 24 May 2027, a total of 45 days, on the TGSE campus in Dharwad.',
  },
  {
    term: 'Who can join',
    answer:
      'Students going into Class 6, 7, 8, 9 or 10. No prior coding is needed for the project and AI work.',
  },
  {
    term: 'What the fee is',
    answer: `The school does not publish the fee online. The admissions office quotes the fee for your child's class and the timings for that batch when you call ${NAP.admissionsPhoneDisplay}.`,
  },
  {
    term: 'What the fee covers',
    answer:
      'All 45 days of teaching in Maths, Science and English, the personality development sessions, the project and AI work, the campus green lab, one industrial tour, school bus transport, and the certificate handed over on parent demo day.',
  },
  {
    term: 'How to register',
    answer:
      'Fill the enquiry form on the summer classes page, or call or WhatsApp the admissions office. Seats are limited and batches are small, so the office confirms availability for your class before you pay anything.',
  },
  {
    term: 'Where it is held',
    answer: `On the TGSE campus at ${NAP.street}, ${NAP.city} ${NAP.postalCode}, ${NAP.region}.`,
  },
];

const faqs = [
  {
    q: 'How much do the summer classes in Dharwad cost?',
    a: `The fee is quoted by the school for each class. Call the admissions office on ${NAP.admissionsPhoneDisplay}, 95380 01300, 98862 28821 or 98806 10767 and they will tell you the fee and the timings for your child's batch.`,
  },
  {
    q: 'Is the fee different for different classes?',
    a: 'Ask the admissions office for your child’s class. The school quotes the fee per class rather than publishing one figure for everyone.',
  },
  {
    q: 'What are the timings?',
    a: 'Timings are set per batch and given by the admissions office on the phone. School bus transport is available, so ask about the route for your area in the same call.',
  },
  {
    q: 'Do I pay before the seat is confirmed?',
    a: 'No. The office confirms whether there is a seat in your child’s class first, then tells you the fee and how to pay it.',
  },
];

export default function FeesAndDatesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-20">
        <PageHero
          title="Summer classes in Dharwad:"
          highlight="fees, timings and dates"
          subtitle="45 days from 2 April to 24 May 2027 for Class 6 to 10, on the TGSE campus. The fee and the batch timings come from the admissions office."
        />

        <section className="bg-[#FDFBF7] py-12 md:py-16 px-5 md:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#5D1528]">
              The short answer
            </h2>
            <dl className="mt-6 bg-white rounded-2xl border border-[#5D1528]/10 p-5 md:p-7 shadow-sm">
              {answers.map((item) => (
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

            <p className="mt-6 text-sm text-gray-600 leading-relaxed">
              We do not publish a fee, a discount or a deadline that the school has not given us.
              If a number is not on this page, the admissions office is the only place to get it.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href={`tel:${NAP.admissionsPhoneE164}`}
                className="inline-flex items-center justify-center gap-2 bg-[#5D1528] text-white font-bold py-3.5 px-7 rounded-lg hover:bg-[#4a1120] transition-colors"
              >
                Call {NAP.admissionsPhoneDisplay}
              </a>
              <Link
                href="/vacation-classes"
                className="inline-flex items-center justify-center gap-2 bg-[#F3D03E] text-[#5D1528] font-bold py-3.5 px-7 rounded-lg hover:bg-white transition-colors"
              >
                See the summer classes page
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-white py-12 md:py-16 px-5 md:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#5D1528]">
              Questions about fees and timings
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
              More about the programme: <Link href="/vacation-classes" className="underline underline-offset-4 text-[#5D1528]">summer vacation classes in Dharwad</Link>, the{' '}
              <Link href="/summer-ai-and-robotics-classes" className="underline underline-offset-4 text-[#5D1528]">AI and robotics part</Link>, or{' '}
              <Link href="/contact" className="underline underline-offset-4 text-[#5D1528]">contact the campus</Link>.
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
            '@id': 'https://tgse.org.in/summer-classes-fees-and-dates#faq',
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

import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/shared/PageHero';
import { pageMetadata, NAP, SITE_URL } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Admission FAQs | TGSE, Dharwad',
  description:
    'Answers to the questions parents ask about admission to The Global School of Excellence, Dharwad: how to apply, which grades, documents, the interaction, fees and visiting the campus.',
  path: '/admission-faqs',
  imageAlt: 'The Global School of Excellence campus, Dharwad',
});

// Every answer below is one the site already gives elsewhere, or a plain
// statement of what the school does. Nothing here is invented: where the
// school has not published something (the fee, the exact document list, the
// entrance test date) the answer says to call the admissions office.
const admissionFaqs = [
  {
    q: 'How do I apply for a place?',
    a: 'In four steps. First an inquiry: fill the online inquiry form or visit the campus for a tour. Then the application form with the required documents. Then a student interaction or assessment to understand grade readiness. Then enrolment, where the admission fee secures the seat.',
  },
  {
    q: 'Which grades do you take?',
    a: 'Grade 1 to Grade 10, on the Karnataka State Board.',
  },
  {
    q: 'Are applications open now?',
    a: 'Yes. The school lists application for 2026-27 as open now. Open house and entrance test dates are shown as announced soon and check website, so the admissions office will confirm the current date when you call.',
  },
  {
    q: 'Is there an entrance test?',
    a: 'The process includes a student interaction or assessment to understand grade readiness. The admissions office will tell you what it involves for your child\'s grade and when it is held.',
  },
  {
    q: 'What documents do I need?',
    a: `The application form asks for the required documents. The admissions office will confirm the exact list for your child: call ${NAP.phoneDisplay} or ${NAP.phoneSecondDisplay}, or write to ${NAP.email}.`,
  },
  {
    q: 'What is the fee?',
    a: `School fees are not published on this site. The admissions office gives the fee and the payment steps on the phone: ${NAP.phoneDisplay} or ${NAP.phoneSecondDisplay}.`,
  },
  {
    q: 'Where is the school?',
    a: `${NAP.name} is at ${NAP.street}, ${NAP.city} ${NAP.postalCode}, ${NAP.region}.`,
  },
  {
    q: 'Can we visit the campus before applying?',
    a: `Yes. A campus visit is part of the first step. Call ${NAP.phoneDisplay} before you come so someone is free to show you around.`,
  },
  {
    q: 'Is school bus transport available?',
    a: 'Yes. School bus transport is available. The admissions office will tell you the route and the stop nearest you.',
  },
  {
    q: 'How is this different from the summer classes?',
    a: 'They are two separate things. Admission is for the school year, Grade 1 to 10. The summer vacation classes are a 45-day programme for Class 6 to 10, running from 2 April to 24 May 2027, with the fee and timings given on call.',
  },
  {
    q: 'Who do I contact?',
    a: `Call ${NAP.phoneDisplay} or ${NAP.phoneSecondDisplay}, or email ${NAP.email}. The summer classes admissions line is ${NAP.admissionsPhoneDisplay}.`,
  },
];

const admissionFaqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${SITE_URL}/admission-faqs#faq`,
  mainEntity: admissionFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
};

export default function AdmissionFaqsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-20">
        <PageHero
          title="Admission"
          highlight="FAQs"
          subtitle="The questions parents ask most about joining TGSE, answered in one place. Where the school has not published something, the answer says who to call rather than guessing."
        />

        <section className="py-14 md:py-20 bg-white px-6 md:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="space-y-4">
              {admissionFaqs.map((faq) => (
                <details
                  key={faq.q}
                  className="group bg-[#FDFBF7] rounded-2xl border border-[#5D1528]/10 p-5 md:p-6"
                >
                  <summary className="flex cursor-pointer items-start justify-between gap-4 list-none">
                    <h2 className="text-base md:text-lg font-serif font-bold text-[#5D1528] leading-snug md:leading-7">
                      {faq.q}
                    </h2>
                    <span className="mt-1 shrink-0 text-[#5D1528] transition-transform group-open:rotate-45 text-xl leading-none">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm md:text-base text-gray-700 leading-relaxed md:leading-7">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>

            <div className="mt-10 bg-[#5D1528] rounded-2xl p-6 md:p-8 text-center text-white">
              <h2 className="font-serif font-bold text-xl md:text-2xl mb-2">Still have a question?</h2>
              <p className="text-white/85 text-sm md:text-base mb-5">
                The admissions office answers the phone during school hours.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a href={'tel:' + NAP.phoneE164} className="bg-[#F3D03E] text-[#5D1528] font-bold py-3 px-6 rounded-lg hover:bg-white transition-colors">
                  Call {NAP.phoneDisplay}
                </a>
                <Link href="/contact" className="bg-white/10 border border-white/25 text-white font-bold py-3 px-6 rounded-lg hover:bg-white/20 transition-colors">
                  Contact and directions
                </Link>
              </div>
            </div>

            <p className="text-center text-gray-600 text-sm mt-8">
              Applying now?{' '}
              <Link href="/admissions" className="text-[#5D1528] font-bold underline decoration-[#F3D03E]">
                The admission process and key dates
              </Link>
              .
            </p>
          </div>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(admissionFaqJsonLd) }}
        />
      </main>
      <Footer />
    </div>
  );
}

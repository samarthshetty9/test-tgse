import {
  LandingHeader,
  LandingHero,
  ShortAnswer,
  CoachingExplainer,
  TakeHomeStrip,
  ProgramJourney,
  PhotoBand,
  ProofBand,
  EnquirySection,
  VacationFaq,
  FinalCta,
  LandingFooter,
  MobileCtaBar,
} from '@/components/vacation/VacationSections';
import { pageMetadata, vacationCourseJsonLd, vacationFaqJsonLd } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Summer Coaching and Vacation Classes in Dharwad | TGSE',
  description:
    'Summer coaching classes in Dharwad for Class 6 to 10 at TGSE: 45 days from 2 April to 24 May 2027 covering Maths, Science, English, personality development and real-time AI projects. Open to students from Hubballi and the twin cities.',
  path: '/vacation-classes',
  image: '/2.jpeg',
  imageAlt: 'Students presenting the science model they built at TGSE, Dharwad',
});

export default function VacationClassesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FDFBF7]">
      <LandingHeader />
      <main className="flex-grow">
        <LandingHero />
        <ShortAnswer />
        <CoachingExplainer />
        <TakeHomeStrip />
        <ProgramJourney />
        <PhotoBand />
        <ProofBand />
        <EnquirySection />
        <VacationFaq />
        <FinalCta />
      </main>
      <LandingFooter />
      <MobileCtaBar />

      {/* The programme and the parents' FAQ, as JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(vacationCourseJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(vacationFaqJsonLd) }}
      />
    </div>
  );
}

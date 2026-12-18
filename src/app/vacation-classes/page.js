import {
  LandingHeader,
  LandingHero,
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

export const metadata = {
  title: 'Summer Vacation Classes 2027 | TGSE',
  description:
    'Admissions open for summer vacation classes at TGSE, Grade 6th to 10th. 2 April to 24 May 2027, 45 days of subjects, personality development and real-time projects with AI, on the TGSE campus in Dharwad.',
};

export default function VacationClassesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FDFBF7]">
      <LandingHeader />
      <main className="flex-grow">
        <LandingHero />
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
    </div>
  );
}

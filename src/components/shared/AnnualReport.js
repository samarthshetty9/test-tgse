import React from 'react';

// The school's annual report, in one place: the file, the label parents see and
// the size shown before they tap it. The About page and the footer both read
// from here, so the file name and the size can never drift apart.
export const ANNUAL_REPORT = {
  year: '2026-27',
  href: '/tgse-annual-report-2026-27.pdf',
  sizeLabel: '22 MB',
  pages: 105,
};

export const ANNUAL_REPORT_LABEL = `Download the annual report ${ANNUAL_REPORT.year}`;

const DownloadIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 4v11" />
    <path d="M7 12l5 5 5-5" />
    <path d="M5 20h14" />
  </svg>
);

/**
 * The download block on the About page: what the file is, and how big it is,
 * before a parent on a phone data plan taps it.
 */
export function AnnualReportCard() {
  return (
    <div className="mt-16 rounded-2xl border border-[#5D1528]/10 bg-[#FDFBF7] p-8 shadow-sm md:mt-20 md:p-10">
      <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between md:gap-12">
        <div className="max-w-xl">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C9A227]">
            Annual report
          </span>
          <h2 className="mt-2 font-serif text-2xl font-bold leading-tight text-[#5D1528] md:text-3xl">
            Annual Report <span className="whitespace-nowrap">{ANNUAL_REPORT.year}</span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-gray-600">
            The school&rsquo;s annual report for the {ANNUAL_REPORT.year} academic year:{' '}
            {ANNUAL_REPORT.pages} pages, {ANNUAL_REPORT.sizeLabel}, as a PDF. Tap it to open the
            report, or save it to your phone.
          </p>
        </div>

        <a
          href={ANNUAL_REPORT.href}
          download
          className="inline-flex min-h-[48px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-full bg-[#5D1528] px-6 py-3 text-center font-semibold text-white transition-colors duration-300 hover:bg-[#721D32] sm:flex-row sm:gap-2.5 sm:px-7"
        >
          <DownloadIcon className="hidden h-5 w-5 shrink-0 sm:block" />
          <span className="leading-snug">{ANNUAL_REPORT_LABEL}</span>
          <span className="text-xs font-medium text-white/60">PDF, {ANNUAL_REPORT.sizeLabel}</span>
        </a>
      </div>
    </div>
  );
}

/**
 * The footer link. Short, because the footer is tight, but it still says what
 * the file is and how big it is.
 */
export function AnnualReportFooterLink() {
  return (
    <a
      href={ANNUAL_REPORT.href}
      download
      className="group inline-flex items-start gap-2 text-sm font-semibold text-[#F3D03E] transition-colors hover:text-white"
    >
      <DownloadIcon className="mt-0.5 h-4 w-4 shrink-0" />
      <span>
        Annual report {ANNUAL_REPORT.year}
        <span className="block text-xs font-medium text-white/50">PDF, {ANNUAL_REPORT.sizeLabel}</span>
      </span>
    </a>
  );
}

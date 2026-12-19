import React from 'react';

// The school's annual report, in one place: the file, the label people see and
// the size shown before they tap it. The home hero and the footer both read
// from here, so the file name and the size can never drift apart.
export const ANNUAL_REPORT = {
  year: '2026-27',
  shortYear: '26-27',
  href: '/tgse-annual-report-2026-27.pdf',
  sizeLabel: '22 MB',
  pages: 105,
};

const DownloadIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 4v11" />
    <path d="M7 12l5 5 5-5" />
    <path d="M5 20h14" />
  </svg>
);

/**
 * The annual report in the home hero.
 *
 * Both variants float over the hero instead of sitting in its layout: `tab`
 * hugs the right edge on wide screens, `pill` floats in the bottom-right
 * corner on phones and tablets, where there is no free space beside the text.
 * Neither pushes the hero taller, and both say what the file is and how big it
 * is before a parent on a phone data plan taps it.
 */
export function AnnualReportHeroLink({ variant = 'tab' }) {
  const isTab = variant === 'tab';

  return (
    <a
      href={ANNUAL_REPORT.href}
      download
      className={
        isTab
          ? 'group absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-start gap-1 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-left shadow-[0_10px_30px_rgba(0,0,0,0.28)] backdrop-blur-sm transition-colors duration-300 hover:border-[#F3D03E]/60 hover:bg-white/20 xl:flex'
          : 'group absolute bottom-2 right-4 z-20 flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.3)] backdrop-blur-sm transition-colors duration-300 hover:border-[#F3D03E]/60 hover:bg-white/20 md:bottom-6 md:right-6 xl:hidden'
      }
    >
      {isTab ? (
        <>
          <span className="flex items-center gap-2">
            <DownloadIcon className="h-4 w-4 shrink-0 text-[#F3D03E]" />
            <span className="whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.12em] text-white">
              Annual report {ANNUAL_REPORT.shortYear}
            </span>
          </span>
          <span className="pl-6 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">
            PDF, {ANNUAL_REPORT.sizeLabel}
          </span>
        </>
      ) : (
        <>
          <DownloadIcon className="h-3.5 w-3.5 shrink-0 text-[#F3D03E]" />
          <span className="whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.1em] text-white">
            Annual report {ANNUAL_REPORT.shortYear}
          </span>
          <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.1em] text-white/60">
            PDF, {ANNUAL_REPORT.sizeLabel}
          </span>
        </>
      )}
    </a>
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

'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { REGISTRATION_FORM_URL } from '@/lib/registration';

// The vacation classes page is a standalone landing page: it carries its own
// registration form and CTA, so the site-wide popup stays out of its way.
const LANDING_PAGE_ROUTES = ['/vacation-classes'];

const AdmissionsPopup = () => {
  const pathname = usePathname();
  const isLandingPage = LANDING_PAGE_ROUTES.includes(pathname);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const lastFocused = useRef(null);

  // Opens on every page load. It runs in the browser only, so nothing is
  // rendered on the server and the popup never hides content from crawlers.
  useEffect(() => {
    if (isLandingPage) return;
    lastFocused.current = document.activeElement;
    setOpen(true);
  }, [isLandingPage]);

  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll('a[href], button:not([disabled])');
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  // Send focus back where it came from when the popup closes.
  useEffect(() => {
    if (open) return;
    const previous = lastFocused.current;
    if (previous && typeof previous.focus === 'function') {
      previous.focus();
    }
  }, [open]);

  if (!open || isLandingPage) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="admissions-popup-title"
        className="relative w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl animate-scale-in"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center hover:bg-[#F3D03E] hover:text-[#5D1528] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D03E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#5D1528]"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="relative bg-gradient-hero px-6 py-10 md:px-10 md:py-12 text-center text-white overflow-hidden border-b-4 border-[#F3D03E]">
          {/* Background glows and dot texture, same as the hero */}
          <div className="absolute top-0 left-0 w-48 h-48 bg-[#F3D03E] rounded-full blur-3xl opacity-10 -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-[#F3D03E] rounded-full blur-3xl opacity-10 translate-x-1/3 translate-y-1/3"></div>
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}
          ></div>

          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 bg-white/10 border border-[#F3D03E]/40 rounded-full px-4 py-1.5 backdrop-blur-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F3D03E] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#F3D03E]"></span>
              </span>
              <span className="text-[#F3D03E] text-[11px] md:text-xs font-bold uppercase tracking-[0.18em]">
                Admissions Open
              </span>
            </span>

            <h2 id="admissions-popup-title" className="text-2xl md:text-3xl font-serif font-bold mt-5 leading-tight md:leading-9">
              Summer Vacation Classes 2027
            </h2>

            <p className="text-white/85 text-sm md:text-base mt-3 leading-relaxed md:leading-6">
              Grade 6th to 10th, 2 April to 24 May 2027, 45 days
            </p>

            <a
              href={REGISTRATION_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center justify-center gap-2 bg-[#F3D03E] text-[#5D1528] font-bold py-3 px-8 rounded shadow-lg hover:bg-white hover:-translate-y-0.5 transition-all duration-300"
            >
              Register Now
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>

            <p className="mt-4 text-white/80 text-sm">
              Call{' '}
              <a href="tel:+919591043381" className="font-bold text-white hover:text-[#F3D03E] transition-colors">
                95910 43381
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdmissionsPopup;

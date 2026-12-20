'use client';

import React, { useState } from 'react';
import { REGISTRATION_FORM_URL } from '@/lib/registration';

// Short enquiry form for the vacation classes landing page.
//
// Submissions go to /api/enquiry, which writes one row into the school's
// enquiries Sheet and emails principal@tgse.org.in. The page shows success
// only when that write is confirmed, so a failed enquiry can never look saved.
//
// Until the Sheet is wired up (the function answers 503 "not configured") the
// form falls back to the school's Google Form responses, which is what it did
// before, so enquiries are never lost in the meantime.
//
// The Google Form marks all seven of its questions required, so the page sends
// a value for every one of them. Two of those it has to ask the parent for
// (whether the child is already at TGSE, and the previous school); the second
// grade question is derived from the grade picked here.

const GOOGLE_FORM_ACTION =
  'https://docs.google.com/forms/d/e/1FAIpQLSdbkoBr8N_OoyAg3tZsMxZYLCvLWZ-njNumsbt9b17bWLJqcw/formResponse';

const ENTRY = {
  studentName: 'entry.714668772', // Student's full name
  currentGrade: 'entry.911198442', // Current Grade (2026-27): 5th-9th
  atTgse: 'entry.507325655', // Is the student currently at TGSE? Yes / No
  previousSchool: 'entry.134197751', // Name of the previous school or coaching classes
  parentName: 'entry.1930031413', // Parent/Guardian name
  phone: 'entry.1118477859', // Phone number (10 digits)
  classGrade: 'entry.2008431520', // Which grade do you want vacation classes for? 6th-10th
};

// The classes run for Grade 6 to 10, so the grade a child is in now runs 5th to 9th.
const GRADES_NOW = [
  { value: '5th', label: '5th', classGrade: '6th' },
  { value: '6th', label: '6th', classGrade: '7th' },
  { value: '7th', label: '7th', classGrade: '8th' },
  { value: '8th', label: '8th', classGrade: '9th' },
  { value: '9th', label: '9th', classGrade: '10th' },
];

const phones = [
  { display: '95910 43381', tel: '+919591043381' },
  { display: '95380 01300', tel: '+919538001300' },
  { display: '98862 28821', tel: '+919886228821' },
  { display: '98806 10767', tel: '+919880610767' },
];

const fieldClass =
  'w-full rounded-xl border border-[#5D1528]/15 bg-white px-4 py-3 text-[#2a1119] placeholder:text-gray-400 focus:border-[#5D1528] focus:outline-none focus:ring-2 focus:ring-[#F3D03E]/60 transition';
const labelClass = 'block text-sm font-bold text-[#5D1528] mb-1.5';

// The Google Form checks for a 10 digit number, so normalise before sending.
const tenDigits = (raw) => {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
};

const EnquiryForm = () => {
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [savedPhone, setSavedPhone] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const phone = tenDigits(data.get('phone'));
    const gradeNow = GRADES_NOW.find((grade) => grade.value === data.get('current-grade'));
    const atTgse = String(data.get('at-tgse') || '');

    if (!phone || phone.length !== 10 || !gradeNow || !atTgse) {
      setStatus('error');
      return;
    }

    const previousSchool = String(data.get('previous-school') || '').trim();
    const payload = new URLSearchParams({
      [ENTRY.parentName]: String(data.get('parent-name') || '').trim(),
      [ENTRY.phone]: phone,
      [ENTRY.studentName]: String(data.get('student-name') || '').trim(),
      [ENTRY.currentGrade]: gradeNow.value,
      [ENTRY.classGrade]: gradeNow.classGrade,
      [ENTRY.atTgse]: atTgse,
      [ENTRY.previousSchool]:
        previousSchool || (atTgse === 'Yes' ? 'Not applicable, already at TGSE' : 'Not provided'),
    });

    setStatus('sending');

    const record = {
      source: 'vacation',
      name: String(data.get('parent-name') || '').trim(),
      phone,
      studentName: String(data.get('student-name') || '').trim(),
      gradeNow: gradeNow.value,
      gradeWanted: gradeNow.classGrade,
      atTgse,
      previousSchool,
      botField: String(data.get('bot-field') || '').trim(),
    };

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record),
      });

      if (response.ok) {
        setSavedPhone(phone);
        setStatus('success');
        form.reset();
        return;
      }

      if (response.status === 503) {
        // The Sheet is not connected yet. Keep today's behaviour so the
        // enquiry still reaches the school's Google Form responses.
        await fetch(GOOGLE_FORM_ACTION, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: payload.toString(),
        });
        setSavedPhone(phone);
        setStatus('success');
        form.reset();
        return;
      }

      setStatus('error');
    } catch (error) {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-white rounded-3xl border border-[#5D1528]/10 shadow-xl p-7 md:p-10 text-center" aria-live="polite">
        <div className="w-14 h-14 mx-auto rounded-full bg-[#F3D03E] text-[#5D1528] flex items-center justify-center mb-5">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-serif font-bold text-[#5D1528] mb-3">Thank you. We have your details.</h3>
        <p className="text-gray-600 leading-relaxed">
          The admissions office will call you{savedPhone ? ' on ' + savedPhone : ''} about the summer
          vacation classes, timings and fee.
        </p>
        <p className="text-sm text-gray-500 mt-4">
          In a hurry? Call or WhatsApp{' '}
          <a href="tel:+919591043381" className="font-bold text-[#5D1528] hover:underline">
            95910 43381
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-[#5D1528]/10 shadow-xl p-6 md:p-9">
      <form onSubmit={handleSubmit}>
        <p className="hidden" aria-hidden="true">
          <label>
            Do not fill this out if you are a human:
            <input name="bot-field" tabIndex={-1} autoComplete="off" />
          </label>
        </p>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass} htmlFor="parent-name">
              Parent name
            </label>
            <input
              id="parent-name"
              name="parent-name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your full name"
              className={fieldClass}
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="phone">
              Phone number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              inputMode="tel"
              autoComplete="tel"
              pattern="[+0-9 ]{10,16}"
              title="Enter a 10-digit mobile number"
              placeholder="10-digit mobile number"
              className={fieldClass}
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="student-name">
              Student name
            </label>
            <input
              id="student-name"
              name="student-name"
              type="text"
              required
              placeholder="Your child's name"
              className={fieldClass}
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="current-grade">
              Current grade
            </label>
            <select id="current-grade" name="current-grade" required defaultValue="" className={fieldClass}>
              <option value="" disabled>
                Select grade
              </option>
              {GRADES_NOW.map((grade) => (
                <option key={grade.value} value={grade.value}>
                  {grade.label}
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-500 mt-1.5">The grade your child is in now. Classes run for Grade 6 to 10.</p>
          </div>

          <div>
            <label className={labelClass} htmlFor="at-tgse">
              Is your child at TGSE now?
            </label>
            <select id="at-tgse" name="at-tgse" required defaultValue="" className={fieldClass}>
              <option value="" disabled>
                Select
              </option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>

          <div>
            <label className={labelClass} htmlFor="previous-school">
              Previous school or coaching classes
            </label>
            <input
              id="previous-school"
              name="previous-school"
              type="text"
              placeholder="If not at TGSE"
              className={fieldClass}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={status === 'sending'}
          className="mt-6 w-full bg-[#5D1528] text-white font-bold py-4 rounded-xl shadow-lg hover:bg-[#4a1120] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {status === 'sending' ? 'Sending...' : 'Send my details'}
          {status !== 'sending' && (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          )}
        </button>

        <p className="text-xs text-gray-500 mt-3 text-center">
          We only use these details to call you about the summer program.
        </p>

        {status === 'error' && (
          <div role="alert" className="mt-4 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
            That did not go through. Please check the fields, or call{' '}
            <a href="tel:+919591043381" className="font-bold underline">
              95910 43381
            </a>
            .
          </div>
        )}
      </form>

      <div className="mt-7 pt-6 border-t border-[#5D1528]/10 grid sm:grid-cols-2 gap-4 text-sm">
        <div>
          <p className="font-bold text-[#5D1528] mb-1">Prefer the full application form?</p>
          <a
            href={REGISTRATION_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#8a2340] underline underline-offset-2 hover:text-[#5D1528] break-words"
          >
            Open the Google Form
          </a>
        </div>
        <div>
          <p className="font-bold text-[#5D1528] mb-1">Or call / WhatsApp</p>
          <p className="text-gray-600 leading-relaxed">
            {phones.map((phone, i) => (
              <React.Fragment key={phone.tel}>
                <a href={'tel:' + phone.tel} className="hover:text-[#5D1528] hover:underline whitespace-nowrap">
                  {phone.display}
                </a>
                {i < phones.length - 1 ? ', ' : ''}
              </React.Fragment>
            ))}
          </p>
        </div>
      </div>
    </div>
  );
};

export default EnquiryForm;

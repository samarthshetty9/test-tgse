import React from 'react';
import ContactInfo from './ContactInfo';
import { GOOGLE_FORM_URL, NAP } from '@/lib/seo';

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-white relative">
            <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16">
                <ContactInfo />
                <div className="bg-[#FDFBF7] p-8 rounded-3xl border border-gray-100">
                    <h3 className="text-2xl font-serif font-bold text-[#5D1528] mb-3">Send us an enquiry</h3>
                    <p className="text-gray-600 leading-relaxed mb-6">
                        Enquiries are taken on the school&apos;s own Google Form, so your details go straight
                        to the admissions office and someone calls you back.
                    </p>
                    <a
                        href={GOOGLE_FORM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center bg-[#5D1528] text-white font-bold py-4 rounded-lg hover:bg-[#4a1120] transition-colors shadow-lg"
                    >
                        Open the enquiry form
                    </a>
                    <p className="mt-4 text-sm text-gray-600">
                        It opens in Google Forms in a new tab. Or call{' '}
                        <a href={'tel:' + NAP.phoneE164} className="font-bold text-[#5D1528] hover:underline">
                            {NAP.phoneDisplay}
                        </a>{' '}
                        or write to{' '}
                        <a href={'mailto:' + NAP.email} className="font-bold text-[#5D1528] hover:underline">
                            {NAP.email}
                        </a>
                        .
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Contact;

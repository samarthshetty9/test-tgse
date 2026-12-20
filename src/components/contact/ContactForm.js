'use client';

import React, { useState } from 'react';
import { NAP } from '@/lib/seo';

const ContactForm = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        message: ''
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [sendState, setSendState] = useState('idle'); // idle | sent | draft | failed

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
        if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        if (!formData.message.trim()) newErrors.message = 'Message is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        setIsSubmitting(true);
        setSendState('idle');

        const name = `${formData.firstName} ${formData.lastName}`.trim();

        try {
            const response = await fetch('/api/enquiry', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ source: 'contact', name, email: formData.email, message: formData.message }),
            });

            if (response.ok) {
                setSendState('sent');
                setFormData({ firstName: '', lastName: '', email: '', message: '' });
            } else if (response.status === 503) {
                // Not wired to the Sheet yet: fall back to the Gmail draft, as before.
                openDraft(name);
                setSendState('draft');
            } else {
                setSendState('failed');
            }
        } catch (error) {
            setSendState('failed');
        } finally {
            setIsSubmitting(false);
        }
    };

    const openDraft = (name) => {
        const to = NAP.email; // the one address the whole site publishes
        const subject = encodeURIComponent(`Contact Form: Message from ${name}`);
        const body = encodeURIComponent(
            `Name: ${name}\n` +
            `Email: ${formData.email}\n\n` +
            `Message:\n${formData.message}`
        );
        // A mailto: link opens whatever mail app the visitor has, on a phone or a
        // desktop, so the fallback is not limited to people signed into Gmail.
        window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    };

    const inputClasses = (fieldName) => `w-full px-4 py-3 rounded-lg border ${errors[fieldName] ? 'border-red-500' : 'border-gray-200'} focus:border-[#5D1528] focus:ring-1 focus:ring-[#5D1528] outline-none transition`;

    return (
        <div className="bg-[#FDFBF7] p-8 rounded-3xl border border-gray-100">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">First Name *</label>
                        <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            className={inputClasses('firstName')}
                            placeholder="John"
                        />
                        {errors.firstName && (
                            <div className="flex items-center gap-2 mt-2 p-2 bg-[#F3D03E]/20 border border-[#F3D03E] rounded-lg">
                                <span className="text-[#F3D03E] text-lg">⚠</span>
                                <p className="text-[#5D1528] text-sm font-medium">{errors.firstName}</p>
                            </div>
                        )}
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Last Name *</label>
                        <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            className={inputClasses('lastName')}
                            placeholder="Doe"
                        />
                        {errors.lastName && (
                            <div className="flex items-center gap-2 mt-2 p-2 bg-[#F3D03E]/20 border border-[#F3D03E] rounded-lg">
                                <span className="text-[#F3D03E] text-lg">⚠</span>
                                <p className="text-[#5D1528] text-sm font-medium">{errors.lastName}</p>
                            </div>
                        )}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Email *</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={inputClasses('email')}
                        placeholder="john@example.com"
                    />
                    {errors.email && (
                        <div className="flex items-center gap-2 mt-2 p-2 bg-[#F3D03E]/20 border border-[#F3D03E] rounded-lg">
                            <span className="text-[#F3D03E] text-lg">⚠</span>
                            <p className="text-[#5D1528] text-sm font-medium">{errors.email}</p>
                        </div>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Message *</label>
                    <textarea
                        rows="4"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        className={inputClasses('message')}
                        placeholder="How can we help you?"
                    ></textarea>
                    {errors.message && (
                        <div className="flex items-center gap-2 mt-2 p-2 bg-[#F3D03E]/20 border border-[#F3D03E] rounded-lg">
                            <span className="text-[#F3D03E] text-lg">⚠</span>
                            <p className="text-[#5D1528] text-sm font-medium">{errors.message}</p>
                        </div>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#5D1528] text-white font-bold py-4 rounded-lg hover:bg-[#4a1120] transition-colors shadow-lg disabled:opacity-50"
                >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>

                {sendState === 'sent' && (
                    <div role="status" className="rounded-xl bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-800">
                        Thank you. Your message is with the school, and the office will reply to {formData.email || 'your email'}.
                    </div>
                )}
                {sendState === 'draft' && (
                    <div role="status" className="rounded-xl bg-[#F3D03E]/15 border border-[#F3D03E] px-4 py-3 text-sm text-[#5D1528]">
                        A Gmail draft has opened in a new tab. Press Send there to deliver it to the school.
                    </div>
                )}
                {sendState === 'failed' && (
                    <div role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                        That did not send. Please try again, or call{' '}
                        <a href="tel:+919886228821" className="font-bold underline">+91 98862 28821</a>{' '}
                        or email{' '}
                        <a href={'mailto:' + NAP.email} className="font-bold underline">{NAP.email}</a>.
                    </div>
                )}
            </form>
        </div>
    );
};

export default ContactForm;

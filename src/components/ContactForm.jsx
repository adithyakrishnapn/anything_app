'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiPost } from '../lib/api';

export default function ContactForm() {
    const router = useRouter();
    const [sending, setSending] = useState(false);
    const [error, setError] = useState('');

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');
        setSending(true);

        const formData = new FormData(event.currentTarget);
        const payload = Object.fromEntries(formData.entries());

        try {
            const result = await apiPost('/leads', {
                name: payload.name,
                email: payload.email,
                company: payload.company,
                industry: payload.industry,
                message: payload.message,
                source: 'contact',
                website: payload.website
            });
            router.push(
                result?.notification === 'failed'
                    ? '/thank-you?notification=email-failed'
                    : '/thank-you'
            );
        } catch (submitError) {
            setError(
                submitError instanceof Error
                    ? submitError.message
                    : 'We could not submit your message. Please try again.'
            );
        } finally {
            setSending(false);
        }
    }

    return (
        <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="contact-name">Name</label>
            <input id="contact-name" name="name" autoComplete="name" required minLength={2} maxLength={120} />

            <label htmlFor="contact-email">Work email</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} />

            <label htmlFor="contact-company">Company (optional)</label>
            <input id="contact-company" name="company" autoComplete="organization" maxLength={160} />

            <label htmlFor="contact-industry">Business type or industry</label>
            <input id="contact-industry" name="industry" maxLength={120} />

            <label htmlFor="contact-message">What would you like to build or improve?</label>
            <textarea id="contact-message" name="message" rows={6} required minLength={10} maxLength={5000} />

            <div className="contact-honeypot" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
            </div>

            {error && <p role="alert" className="contact-error">{error}</p>}
            <button type="submit" className="button-primary" disabled={sending}>
                {sending ? 'Sending…' : 'Send message'}
            </button>
        </form>
    );
}

'use client';

import emailjs from '@emailjs/browser';

emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY);

export const sendEmail = (props) => {
    const templateParams = {
        from_name: `Anything Ventures -- ${props.from_name || props.name}`,
        to_name: 'Anything Ventures Team',
        message: props.message,
        reply_to: props.email,
        industry: props.industry,
        subject: props.subject || 'New message from Anything Ventures',
        lead_name: props.lead_name || props.name,
        lead_company: props.lead_company,
    };

    // Return the promise so callers can handle UI state and errors
    return emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        templateParams
    );
};
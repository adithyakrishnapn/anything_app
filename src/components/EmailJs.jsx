import emailjs from '@emailjs/browser';

emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);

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
    return emailjs.send(import.meta.env.VITE_EMAILJS_SERVICE_ID, import.meta.env.VITE_EMAILJS_TEMPLATE_ID, templateParams);
};
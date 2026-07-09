import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Calendar, Mail, User, Briefcase, MessageSquare, Send } from 'lucide-react';
import { sendEmail } from '../components/EmailJs';
import Clients from '../components/Clients';
import { siteUrl } from '../helper/SiteHelper';
import { apiPost } from '../lib/api';

const BookDemo = () => {
    const [formState, setFormState] = useState({
        name: '',
        email: '',
        industry: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);
    const [errors, setErrors] = useState({});
    const [sending, setSending] = useState(false);
    const [serverError, setServerError] = useState('');

    const validate = () => {
        const e = {};
        if (!formState.name || formState.name.trim().length < 2) e.name = 'Please enter your full name (at least 2 characters).';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formState.email || !emailRegex.test(formState.email)) e.email = 'Please enter a valid email address.';
        if (!formState.industry) e.industry = 'Please select an industry.';
        if (!formState.message || formState.message.trim().length < 10) e.message = 'Please provide more details (at least 10 characters).';
        return e;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setServerError('');
        const validationErrors = validate();
        if (Object.keys(validationErrors).length) {
            setErrors(validationErrors);
            return;
        }
        setErrors({});
        setSending(true);
        try {
            const leadPayload = {
                name: formState.name,
                email: formState.email,
                industry: formState.industry,
                message: formState.message,
                source: 'book-demo',
                status: 'new'
            };

            const [leadResult, emailResult] = await Promise.allSettled([
                apiPost('/leads', leadPayload),
                sendEmail({
                    from_name: formState.name,
                    email: formState.email,
                    message: formState.message,
                    industry: formState.industry,
                    subject: `New consultation request from ${formState.name}`,
                    lead_name: formState.name
                })
            ]);

            if (leadResult.status === 'rejected' && emailResult.status === 'rejected') {
                throw new Error('Failed to send request. Please try again later.');
            }

            setSubmitted(true);

            if (leadResult.status === 'rejected') {
                setServerError('Your message was sent, but the lead record could not be saved right now.');
            }
        } catch (err) {
            console.error('Send failed', err);
            setServerError('Failed to send request. Please try again later.');
        } finally {
            setSending(false);
        }
    };

    const handleChange = (e) => {
        setFormState({ ...formState, [e.target.name]: e.target.value });
    };

    return (
        <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{
                minHeight: '100vh',
                background: '#fff',
                display: 'flex',
                flexDirection: 'column'
            }}
        >
            <Helmet>
                <title>Book a Free Demo | anythingventures</title>
                <meta
                    name="description"
                    content="Schedule a free 30-minute consultation with anythingventures. Get a custom website strategy and demo tailored to your business."
                />
                <meta
                    name="keywords"
                    content="book demo, free consultation, website strategy, web design call, project inquiry, digital agency consultation"
                />
                <link rel="canonical" href={`${siteUrl}/book-demo`} />
                <meta property="og:title" content="Book a Free Demo | anythingventures" />
                <meta
                    property="og:description"
                    content="Schedule a free consultation and receive a tailored website strategy for your business."
                />
                <meta property="og:url" content={`${siteUrl}/book-demo`} />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="anythingventures" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Book a Free Demo | anythingventures" />
                <meta
                    name="twitter:description"
                    content="Schedule a free consultation and receive a tailored website strategy for your business."
                />
            </Helmet>
            <section className="section-padding" style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
                <div className="container">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                        gap: '4rem',
                        alignItems: 'center'
                    }}>
                        {/* Text Content */}
                        <div>
                            <span style={{
                                color: '#111',
                                fontWeight: 600,
                                letterSpacing: '1px',
                                textTransform: 'uppercase',
                                fontSize: '0.9rem',
                                display: 'block',
                                marginBottom: '1rem'
                            }}>
                                <Calendar size={16} style={{ display: 'inline', marginRight: '8px' }} />
                                Schedule a Call
                            </span>
                            <h1 style={{
                                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                                lineHeight: 1.1,
                                marginBottom: '1.5rem',
                                fontWeight: 700
                            }}>
                                Let's build something <span style={{ color: '#888' }}>extraordinary.</span>
                            </h1>
                            <p style={{ fontSize: '1.1rem', color: '#666', lineHeight: 1.6, marginBottom: '2rem' }}>
                                Book a free 30-minute consultation. We'll discuss your business goals, show you relevant templates, and outline a strategy for your success.
                            </p>

                            <div style={{
                                padding: '2rem',
                                background: '#f9f9f9',
                                borderRadius: '16px',
                                border: '1px solid #eee'
                            }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>What happens next?</h3>
                                <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: '#555' }}>
                                    <li style={{ display: 'flex', gap: '10px' }}>
                                        <div style={{ background: '#111', color: '#fff', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>1</div>
                                        We analyze your current digital presence.
                                    </li>
                                    <li style={{ display: 'flex', gap: '10px' }}>
                                        <div style={{ background: '#111', color: '#fff', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>2</div>
                                        We propose a custom design or template.
                                    </li>
                                    <li style={{ display: 'flex', gap: '10px' }}>
                                        <div style={{ background: '#111', color: '#fff', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>3</div>
                                        You get a free homepage preview.
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Form */}
                        <div style={{
                            background: '#fff',
                            padding: '3rem',
                            borderRadius: '24px',
                            boxShadow: '0 20px 60px rgba(0,0,0,0.08)',
                            border: '1px solid #f0f0f0'
                        }}>
                            {!submitted ? (
                                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                    {serverError && (
                                        <div style={{ color: '#DC2626', marginBottom: '0.5rem', fontSize: '0.95rem' }}>{serverError}</div>
                                    )}
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.9rem' }}>Full Name</label>
                                        <div style={{ position: 'relative' }}>
                                            <User size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#888' }} />
                                            <input
                                                type="text"
                                                name="name"
                                                required
                                                value={formState.name}
                                                onChange={handleChange}
                                                placeholder="John Doe"
                                                style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '8px', border: '1px solid #e0e0e0', background: '#f9f9f9', fontSize: '1rem', outline: 'none' }}
                                            />
                                        </div>
                                        {errors.name && <div style={{ color: '#DC2626', fontSize: '0.85rem', marginTop: '6px' }}>{errors.name}</div>}
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.9rem' }}>Email Address</label>
                                        <div style={{ position: 'relative' }}>
                                            <Mail size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#888' }} />
                                            <input
                                                type="email"
                                                name="email"
                                                required
                                                value={formState.email}
                                                onChange={handleChange}
                                                placeholder="john@company.com"
                                                style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '8px', border: '1px solid #e0e0e0', background: '#f9f9f9', fontSize: '1rem', outline: 'none' }}
                                            />
                                        </div>
                                        {errors.email && <div style={{ color: '#DC2626', fontSize: '0.85rem', marginTop: '6px' }}>{errors.email}</div>}
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.9rem' }}>Industry / Business Type</label>
                                        <div style={{ position: 'relative' }}>
                                            <Briefcase size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#888' }} />
                                            <select
                                                name="industry"
                                                required
                                                value={formState.industry}
                                                onChange={handleChange}
                                                style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '8px', border: '1px solid #e0e0e0', background: '#f9f9f9', fontSize: '1rem', outline: 'none', appearance: 'none', color: formState.industry ? '#111' : '#888' }}
                                            >
                                                <option value="" disabled>Select Industry</option>
                                                <option value="medical">Medical & Healthcare</option>
                                                <option value="restaurant">Restaurant & Hospitality</option>
                                                <option value="services">Local Services (HVAC, Plumbing, etc)</option>
                                                <option value="retail">Retail & E-commerce</option>
                                                <option value="tech">Tech & Startup</option>
                                                <option value="other">Other</option>
                                            </select>
                                        </div>
                                                     {errors.industry && <div style={{ color: '#DC2626', fontSize: '0.85rem', marginTop: '6px' }}>{errors.industry}</div>}
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.9rem' }}>Project Details</label>
                                        <div style={{ position: 'relative' }}>
                                            <MessageSquare size={18} style={{ position: 'absolute', left: '15px', top: '20px', color: '#888' }} />
                                            <textarea
                                                name="message"
                                                required
                                                value={formState.message}
                                                onChange={handleChange}
                                                placeholder="Tell us a bit about your project..."
                                                style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '8px', border: '1px solid #e0e0e0', background: '#f9f9f9', fontSize: '1rem', outline: 'none', minHeight: '120px', resize: 'vertical' }}
                                            />
                                        </div>
                                        {errors.message && <div style={{ color: '#DC2626', fontSize: '0.85rem', marginTop: '6px' }}>{errors.message}</div>}
                                    </div>

                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        type="submit"
                                        disabled={sending}
                                        style={{
                                            background: '#111',
                                            color: '#fff',
                                            padding: '1.2rem',
                                            borderRadius: '8px',
                                            fontWeight: 600,
                                            fontSize: '1rem',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '10px',
                                            opacity: sending ? 0.65 : 1,
                                            pointerEvents: sending ? 'none' : 'auto'
                                        }}
                                    >
                                        {sending ? 'Sending...' : 'Send Request'} <Send size={18} />
                                    </motion.button>
                                </form>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    style={{ textAlign: 'center', padding: '2rem 0' }}
                                >
                                    <div style={{
                                        width: '80px',
                                        height: '80px',
                                        borderRadius: '50%',
                                        background: '#E6FFFA',
                                        color: '#10B981',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        margin: '0 auto 1.5rem auto'
                                    }}>
                                        <Send size={40} />
                                    </div>
                                    <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Request Received!</h3>
                                    <p style={{ color: '#666', lineHeight: 1.6 }}>
                                        Thanks, {formState.name}. We've received your request and will be in touch shortly to schedule your demo.
                                    </p>
                                </motion.div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <Clients />
        </motion.main>
    );
};

export default BookDemo;

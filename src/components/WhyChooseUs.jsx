'use client';

import React from 'react';
import { motion as Motion } from 'framer-motion';
import { CheckCircle2, Zap, Code2, MessageSquare } from 'lucide-react';

const WhyChooseUs = () => {
    const features = [
        {
            icon: <Zap size={32} color="#FBBF24" />,
            title: 'High-Converting Design',
            desc: 'Every pixel is designed to turn visitors into paying customers.'
        },
        {
            icon: <CheckCircle2 size={32} color="#10B981" />,
            title: 'Fast Delivery',
            desc: 'Get your premium website up and running in days, not months.'
        },
        {
            icon: <Code2 size={32} color="#3B82F6" />,
            title: 'Clean Code',
            desc: 'SEO-friendly, high-performance clean code that Google loves.'
        },
        {
            icon: <MessageSquare size={32} color="#EC4899" />,
            title: 'Dedicated Support',
            desc: 'Clear communication and support whenever experienced you need it.'
        },
    ];

    return (
        <section className="section-padding">
            <div className="container">
                <div style={{
                    background: '#111',
                    borderRadius: '24px',
                    padding: '4rem 2rem',
                    color: '#fff',
                    textAlign: 'center',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    {/* Background Glow */}
                    <div style={{
                        position: 'absolute',
                        top: '-50%',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '600px',
                        height: '600px',
                        background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0) 70%)',
                        pointerEvents: 'none'
                    }} />

                    <Motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        style={{ position: 'relative', zIndex: 1, marginBottom: '3rem' }}
                    >
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Why Agencies Choose Us</h2>
                        <p style={{ color: '#ccc', maxWidth: '600px', margin: '0 auto' }}>
                            We don't just build websites; we build business tools.
                        </p>
                    </Motion.div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '2rem',
                        position: 'relative',
                        zIndex: 1
                    }}>
                        {features.map((feature, index) => (
                            <Motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                style={{
                                    background: 'rgba(255,255,255,0.05)',
                                    padding: '2rem',
                                    borderRadius: '16px',
                                    backdropFilter: 'blur(10px)',
                                    textAlign: 'left'
                                }}
                            >
                                <div style={{ marginBottom: '1.5rem' }}>{feature.icon}</div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.8rem', fontWeight: 600 }}>{feature.title}</h3>
                                <p style={{ color: '#aaa', fontSize: '0.95rem', lineHeight: 1.6 }}>{feature.desc}</p>
                            </Motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;

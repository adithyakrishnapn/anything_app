'use client';

import React from 'react';
import { motion as Motion } from 'framer-motion';

const Process = () => {
    const steps = [
        { num: '01', title: 'Free Demo', desc: 'Request a demo and we build a custom homepage for you to review.' },
        { num: '02', title: 'Design Approval', desc: 'Refine the design until it perfectly matches your vision.' },
        { num: '03', title: 'Development', desc: 'We code your site using the latest technologies for speed and SEO.' },
        { num: '04', title: 'Launch', desc: 'We deploy your site and ensure everything runs smoothly.' },
    ];

    return (
        <section className="section-padding">
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>How It Works</h2>
                    <p style={{ color: '#666' }}>Simple, transparent, and risk-free.</p>
                </div>

                <div style={{ position: 'relative' }}>
                    {/* Connecting Line (Desktop) */}
                    <div style={{
                        position: 'absolute',
                        top: '50px',
                        left: '0',
                        width: '100%',
                        height: '2px',
                        background: '#f0f0f0',
                        zIndex: 0,
                        display: 'none', // hidden on mobile, shown via css
                    }} className="process-line" />

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                        gap: '2rem',
                        position: 'relative',
                        zIndex: 1
                    }}>
                        {steps.map((step, index) => (
                            <Motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                style={{ textAlign: 'center', background: '#fff', padding: '1rem' }}
                            >
                                <div style={{
                                    width: '100px',
                                    height: '100px',
                                    borderRadius: '50%',
                                    background: '#fff',
                                    border: '10px solid #f9f9f9',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 1.5rem auto',
                                    fontSize: '1.5rem',
                                    fontWeight: 700,
                                    color: '#111',
                                    boxShadow: '0 10px 20px rgba(0,0,0,0.05)'
                                }}>
                                    {step.num}
                                </div>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.8rem' }}>{step.title}</h3>
                                <p style={{ color: '#666', fontSize: '0.9rem', lineHeight: 1.5 }}>{step.desc}</p>
                            </Motion.div>
                        ))}
                    </div>
                </div>
            </div>
            <style>{`
                @media (min-width: 768px) {
                    .process-line { display: block !important; }
                }
            `}</style>
        </section>
    );
};

export default Process;

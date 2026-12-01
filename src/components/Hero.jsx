'use client';

import React from 'react';
import { motion as Motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import Link from 'next/link';

const Hero = () => {
    return (
        <section className="hero" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#fff',
            position: 'relative',
            overflow: 'hidden',
            paddingTop: '80px' // Offset for fixed navbar
        }}>
            {/* Background elements */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, opacity: 0.4, pointerEvents: 'none' }}>
                <div style={{ position: 'absolute', top: '10%', right: '10%', width: '300px', height: '300px', background: '#e0e7ff', borderRadius: '50%', filter: 'blur(80px)', opacity: 0.6 }} />
                <div style={{ position: 'absolute', bottom: '10%', left: '10%', width: '400px', height: '400px', background: '#f0f9ff', borderRadius: '50%', filter: 'blur(80px)', opacity: 0.5 }} />
            </div>

            <div className="container hero-container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                <Motion.div
                    initial={false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{ maxWidth: '900px', margin: '0 auto' }}
                >
                    <div className="hero-badge" style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '8px 16px',
                        borderRadius: '50px',
                        background: '#f5f5f7',
                        border: '1px solid #eee',
                        marginBottom: '2rem'
                    }}>
                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10B981', display: 'block' }} />
                        <span style={{ fontSize: '0.85rem', fontWeight: 500, color: '#666' }}>Accepting new clients for 2026</span>
                    </div>

                    <h1 className="hero-title" style={{
                        fontSize: 'clamp(3rem, 6vw, 5rem)',
                        fontWeight: 800,
                        color: '#111',
                        lineHeight: 1.1,
                        marginBottom: '1.5rem',
                        letterSpacing: '-1.5px'
                    }}>
                        Websites that turn <br className="hero-line-break" />
                        <span style={{
                            background: 'linear-gradient(90deg, #111, #666)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>
                            visitors into customers.
                        </span>
                    </h1>

                    <p className="hero-desc" style={{
                        fontSize: '1.25rem',
                        color: '#666',
                        maxWidth: '700px',
                        margin: '0 auto 2.5rem auto',
                        lineHeight: 1.6
                    }}>
                        We build premium, high-speed websites for ambitious businesses.
                        No bloat, no builders—just clean code and results.
                    </p>

                    <div className="hero-actions" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                        <Link href="/book-demo" style={{ textDecoration: 'none' }}>
                            <Motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                style={{
                                    padding: '1rem 2rem',
                                    background: '#111',
                                    color: '#fff',
                                    borderRadius: '50px',
                                    fontWeight: 600,
                                    fontSize: '1.1rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    border: 'none',
                                    cursor: 'pointer',
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.15)'
                                }}
                            >
                                Get Started <ArrowRight size={20} />
                            </Motion.button>
                        </Link>

                        <Link href="/templates" style={{ textDecoration: 'none' }}>
                            <Motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                style={{
                                    padding: '1rem 2rem',
                                    background: '#fff',
                                    color: '#111',
                                    borderRadius: '50px',
                                    fontWeight: 600,
                                    fontSize: '1.1rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    border: '1px solid #e0e0e0',
                                    cursor: 'pointer'
                                }}
                            >
                                <Play size={18} fill="currentColor" color="#111" /> View Templates
                            </Motion.button>
                        </Link>
                    </div>


                    {/* Social/Trust Proof */}
                    <div className="hero-trust" style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid #f5f5f5', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', opacity: 0.6 }}>
                        <span style={{ fontSize: '0.9rem', color: '#888' }}>Trusted by businesses in</span>
                        <div className="hero-trust-list" style={{ display: 'flex', gap: '2rem', filter: 'grayscale(100%)', opacity: 0.7 }}>
                            {/* Simple text placeholders for logos for now */}
                            <span style={{ fontWeight: 600, color: '#444' }}>Technology</span>
                            <span style={{ fontWeight: 600, color: '#444' }}>Healthcare</span>
                            <span style={{ fontWeight: 600, color: '#444' }}>E-commerce</span>
                            <span style={{ fontWeight: 600, color: '#444' }}>Finance</span>
                        </div>
                    </div>
                </Motion.div>
            </div>

            <style>{`
                .hero-line-break {
                    display: none;
                }
                @media (min-width: 768px) {
                    .hero-line-break {
                        display: block;
                    }
                }
            `}</style>
        </section>
    );
};

export default Hero;

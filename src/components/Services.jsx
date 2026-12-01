'use client';

import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Stethoscope, Utensils, Wrench, Store } from 'lucide-react';

const Services = () => {
    const industries = [
        { title: 'Medical', icon: <Stethoscope size={32} />, desc: 'Clinics, Dentists, Private Practice' },
        { title: 'Restaurants', icon: <Utensils size={32} />, desc: 'Fine Dining, Cafes, Bars' },
        { title: 'Local Services', icon: <Wrench size={32} />, desc: 'Plumbers, HVAC, Electricians' },
        { title: 'Small Business', icon: <Store size={32} />, desc: 'Retail, Boutiques, Agencies' },
    ];

    return (
        <section className="section-padding" style={{ background: '#fff' }}>
            <div className="container">
                <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', letterSpacing: '-0.02em' }}>Industries We Serve</h2>
                    <p style={{ color: '#666', maxWidth: '600px', margin: '0 auto' }}>
                        Specialized designs optimized for your specific business needs.
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '2rem'
                }}>
                    {industries.map((item, index) => (
                        <Motion.div
                            key={index}
                            whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.08)' }}
                            transition={{ type: "spring", stiffness: 300 }}
                            style={{
                                padding: '2.5rem',
                                background: '#f9f9f9',
                                borderRadius: '16px',
                                cursor: 'pointer',
                                transition: 'background 0.3s ease',
                                border: '1px solid transparent'
                            }}
                        >
                            <div style={{
                                marginBottom: '1.5rem',
                                background: '#fff',
                                width: '60px',
                                height: '60px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: '12px',
                                boxShadow: '0 4px 10px rgba(0,0,0,0.05)'
                            }}>
                                {item.icon}
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.8rem' }}>{item.title}</h3>
                            <p style={{ color: '#666', lineHeight: 1.5 }}>{item.desc}</p>
                        </Motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;

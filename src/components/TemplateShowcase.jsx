'use client';

import React, { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Eye, Loader } from 'lucide-react';

const TemplateShowcase = () => {
    const [filter, setFilter] = useState('All');

    // Updated templates with live URLs
    const templates = [
        {
            id: 1,
            title: 'Medical Clinic',
            category: 'Medical',
            url: 'https://glittery-tartufo-fde471.netlify.app/',
            color: '#4facfe'
        },
        {
            id: 2,
            title: 'Lumière Dining',
            category: 'Restaurant',
            url: 'https://gregarious-halva-7a4061.netlify.app/',
            color: '#ff9a9e'
        },
        {
            id: 3,
            title: 'Serenity Lodge',
            category: 'Hotels',
            url: 'https://lustrous-salmiakki-b32441.netlify.app/',
            color: '#a18cd1'
        },
        {
            id: 4,
            title: 'Lumina Services',
            category: 'Small Business',
            url: 'https://glittery-moxie-e12172.netlify.app/',
            color: '#fbc2eb'
        },
        {
            id: 5,
            title: 'Premier Services',
            category: 'Local Services',
            url: 'https://fastidious-alfajores-dbae63.netlify.app/',
            color: '#84fab0'
        },
        {
            id: 6,
            title: 'Game Cafe',
            category: 'Restaurant',
            url: 'https://fastidious-begonia-911f81.netlify.app/',
            color: '#ffecd2'
        },
    ];

    const categories = ['All', 'Medical', 'Restaurant', 'Hotels', 'Small Business', 'Local Services'];
    const filteredTemplates = filter === 'All' ? templates : templates.filter(t => t.category === filter);

    return (
        <section className="section-padding templates-section" style={{ background: '#f5f5f7' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Premium Templates</h2>
                    <p style={{ color: '#666', marginBottom: '2rem' }}>Browse our collection of high-converting designs.</p>

                    {/* Filters */}
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                style={{
                                    padding: '0.6rem 1.5rem',
                                    borderRadius: '50px',
                                    background: filter === cat ? '#111' : '#fff',
                                    color: filter === cat ? '#fff' : '#111',
                                    border: '1px solid #ddd',
                                    transition: 'all 0.3s ease',
                                    fontSize: '0.9rem',
                                    fontWeight: 500,
                                    cursor: 'pointer'
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="templates-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(500px, 1fr))', gap: '2rem' }}>
                    <AnimatePresence mode="popLayout">
                        {filteredTemplates.map((template) => (
                            <TemplateCard key={template.id} template={template} />
                        ))}
                    </AnimatePresence>
                </div>
            </div>
            <style>{`
                @media (max-width: 768px) {
                    .container div[style*="gridTemplateColumns"] {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </section>
    );
};

const TemplateCard = ({ template }) => {
    const [isLoading, setIsLoading] = useState(true);

    return (
        <Motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4 }}
            whileHover={{ y: -10 }}
            style={{
                background: '#fff',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
                display: 'flex',
                flexDirection: 'column'
            }}
        >
            {/* Browser Header */}
            <div style={{
                padding: '1rem',
                borderBottom: '1px solid #f0f0f0',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: '#fff'
            }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ff5f56' }} />
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ffbd2e' }} />
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#27c93f' }} />
                <div style={{
                    marginLeft: 'auto',
                    background: '#f2f2f2',
                    padding: '5px 15px',
                    borderRadius: '4px',
                    fontSize: '0.7rem',
                    color: '#aaa',
                    width: '60%',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                }}>
                    {template.url}
                </div>
            </div>

            {/* Iframe Container */}
            <div style={{
                height: '400px',
                background: '#fafafa',
                position: 'relative',
                overflow: 'hidden'
            }} className="iframe-container">

                {isLoading && (
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: '#f9f9f9',
                        zIndex: 2
                    }}>
                        <Loader className="spin" size={32} color="#888" />
                    </div>
                )}

                <iframe
                    src={template.url}
                    title={template.title}
                    onLoad={() => setIsLoading(false)}
                    loading="lazy"
                    style={{
                        border: 'none',
                        // Scale content to look better in preview
                        transform: 'scale(0.8)', // Slight zoom out to fit more content
                        transformOrigin: 'top left',
                        width: '125%', // Compensate for scale
                        height: '125%', // Compensate for scale
                        transition: 'opacity 0.5s ease',
                        opacity: isLoading ? 0 : 1,
                        pointerEvents: 'none' // Prevent interaction within showcase to keep scroll smooth
                    }}
                />

                {/* Overlay on hover */}
                <Motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: 'rgba(0,0,0,0.4)',
                        backdropFilter: 'blur(5px)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '1rem',
                        zIndex: 3
                    }}
                >
                    <a href={template.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                        <button style={{
                            background: '#fff',
                            color: '#111',
                            padding: '0.8rem 1.5rem',
                            borderRadius: '50px',
                            fontWeight: 600,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            cursor: 'pointer'
                        }}>
                            <Eye size={18} /> View Live Demo
                        </button>
                    </a>
                </Motion.div>
            </div>

            {/* Footer info */}
            <div style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff' }}>
                <div>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>{template.title}</h3>
                    <span style={{ fontSize: '0.85rem', color: '#888' }}>{template.category}</span>
                </div>
                <a href={template.url} target="_blank" rel="noopener noreferrer" style={{ color: '#111' }}>
                    <button style={{
                        background: 'transparent',
                        color: '#111',
                        fontWeight: 600,
                        fontSize: '0.9rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px',
                        cursor: 'pointer'
                    }}>
                        Details <ExternalLink size={16} />
                    </button>
                </a>
            </div>
            <style>{`
                @keyframes spin { 100% { transform: rotate(360deg); } }
                .spin { animation: spin 1s linear infinite; }
            `}</style>
        </Motion.div>
    );
};

export default TemplateShowcase;

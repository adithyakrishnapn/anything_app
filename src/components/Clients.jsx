'use client';

import React from 'react';
import { motion as Motion } from 'framer-motion';

const Clients = () => {
    const clients = [
        { name: 'Kovai Fastners Company', sector: 'Manufacturing', result: 'Optimized Seo' },
        { name: 'Venkatesh Electro plating', sector: 'Metal finishers', result: 'Increased leads' },
    ];

    return (
        <section className="section-padding clients-section">
            <div className="container">
                <Motion.div
                    className="clients-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div>
                        <span className="clients-kicker">Client trust</span>
                        <h2 className="clients-title">Quietly powering modern teams.</h2>
                    </div>
                    <p className="clients-desc">
                        Lean builds, measurable outcomes, and a calm process from kickoff to launch.
                    </p>
                </Motion.div>

                <div className="clients-shell">
                    <div className="clients-grid">
                        {clients.map((client, index) => (
                            <Motion.div
                                key={client.name}
                                className="clients-card"
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05, duration: 0.4 }}
                            >
                                <div className="clients-name">{client.name}</div>
                                <div className="clients-meta">{client.sector}</div>
                                <div className="clients-result">{client.result}</div>
                            </Motion.div>
                        ))}
                    </div>

                    {/* <motion.div
                        className="clients-highlight"
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="clients-highlight-label">Highlight</span>
                        <h3 className="clients-highlight-title">Atlas Health</h3>
                        <p className="clients-highlight-desc">
                            A conversion-first site refresh that lifted consultations by 32% in six weeks.
                        </p>
                        <div className="clients-metrics">
                            <span className="clients-metric">3-week launch</span>
                            <span className="clients-metric">98% Lighthouse</span>
                            <span className="clients-metric">0% template bloat</span>
                        </div>
                    </motion.div> */}
                </div>
            </div>
        </section>
    );
};

export default Clients;

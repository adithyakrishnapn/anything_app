import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CTA = () => {
    return (
        <section className="cta-section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="cta-card"
                >
                    <div className="cta-content">
                        <h2 className="cta-title">
                            See your website before you pay.
                        </h2>
                        <p className="cta-desc">
                            Join hundreds of businesses growing with a premium website.
                        </p>

                        <Link to="/book-demo" style={{ textDecoration: 'none' }}>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                animate={{ boxShadow: ['0 0 0 0px rgba(255,255,255,0.2)', '0 0 0 20px rgba(255,255,255,0)'] }}
                                transition={{ boxShadow: { duration: 1.5, repeat: Infinity } }}
                                className="cta-button"
                            >
                                Request Free Demo <ArrowRight size={20} />
                            </motion.button>
                        </Link>
                    </div>

                    {/* Abstract Shapes */}
                    <div className="cta-bg-shapes" />
                </motion.div>
            </div>
        </section>
    );
};

export default CTA;

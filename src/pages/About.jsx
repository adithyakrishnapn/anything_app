import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Globe2, Users, Rocket, Clock } from 'lucide-react';
import CTA from '../components/CTA';
import Clients from '../components/Clients';
import { siteUrl } from '../helper/SiteHelper';

const About = () => {

    return (
        <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <Helmet>
                <title>About | anythingventures Web Development Studio</title>
                <meta
                    name="description"
                    content="Learn how anythingventures combines global talent with premium standards to build high-quality digital products for businesses."
                />
                <meta
                    name="keywords"
                    content="about web development studio, global talent, India web agency, premium web design, product development team, business-first development"
                />
                <link rel="canonical" href={`${siteUrl}/about`} />
                <meta property="og:title" content="About anythingventures" />
                <meta
                    property="og:description"
                    content="Global talent. Premium standards. Learn how we help businesses grow with world-class development."
                />
                <meta property="og:url" content={`${siteUrl}/about`} />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="anythingventures" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="About anythingventures" />
                <meta
                    name="twitter:description"
                    content="Global talent. Premium standards. Learn how we help businesses grow with world-class development."
                />
            </Helmet>
            {/* Hero */}
            <section className="section-padding" style={{
                background: '#f9f9f9',
                minHeight: '90vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
                    <span style={{
                        color: '#666',
                        textTransform: 'uppercase',
                        letterSpacing: '2px',
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        display: 'block',
                        marginBottom: '1rem'
                    }}>
                        Who We Are
                    </span>
                    <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', marginBottom: '2rem', fontWeight: 700, lineHeight: 1.2 }}>
                        Global Talent.<br />
                        <span style={{ color: '#666' }}>Premium Standards.</span>
                    </h1>
                    <p style={{ fontSize: '1.25rem', color: '#444', lineHeight: 1.6 }}>
                        We are a web development studio based in India, dedicated to helping businesses grow.
                        We combine high-quality engineering with a business-first mindset.
                    </p>
                </div>
            </section>

            {/* The Strategy */}
            <section className="section-padding">
                <div className="container">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '4rem',
                        alignItems: 'center'
                    }}>
                        <div>
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Different Location.<br />Same Standards.</h2>
                            <p style={{ color: '#666', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                                Many businesses know they need a website but hesitate due to high agency costs or the risk of freelancers. We bridge that gap.
                            </p>
                            <p style={{ color: '#666', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                                Being based in India allows us to offer premium-tier development at competitive pricing, without compromising on quality or communication. We follow global business hours and practices to ensure seamless collaboration.
                            </p>
                            <div style={{
                                padding: '1.5rem',
                                background: '#f5f5f7',
                                borderLeft: '4px solid #111',
                                borderRadius: '0 8px 8px 0'
                            }}>
                                <p style={{ fontStyle: 'italic', color: '#333', fontWeight: 500 }}>
                                    "We don't just write code. We build assets that solve business problems."
                                </p>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gap: '2rem' }}>
                            <Feature
                                icon={<Globe2 size={28} />}
                                title="Global Advantage"
                                desc="High-quality work at competitive rates, leveraging global talent pools."
                            />
                            <Feature
                                icon={<Clock size={28} />}
                                title="Time Zone Aligned"
                                desc="We work when you work. Overlapping hours for clear, real-time communication."
                            />
                            <Feature
                                icon={<Rocket size={28} />}
                                title="Results Focused"
                                desc="We care about your ROI. Speed, performance, and conversion are our top priorities."
                            />
                        </div>
                    </div>
                </div>
            </section>

            <section className="section-padding" style={{ background: '#111', color: '#fff' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>How We Integration</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                        {['Discovery', 'Free Demo', 'Approval', 'Development', 'Launch'].map((step, idx) => (
                            <div key={idx} style={{ position: 'relative' }}>
                                <div style={{
                                    fontSize: '4rem',
                                    fontWeight: 700,
                                    color: 'rgba(255,255,255,0.1)',
                                    marginBottom: '-20px',
                                    position: 'absolute',
                                    top: '-30px',
                                    left: '50%',
                                    transform: 'translateX(-50%)'
                                }}>
                                    0{idx + 1}
                                </div>
                                <h3 style={{ position: 'relative', zIndex: 1, fontSize: '1.5rem' }}>{step}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Clients />

            <CTA />
        </motion.main>
    );
};

const Feature = ({ icon, title, desc }) => (
    <div style={{ display: 'flex', gap: '1.5rem' }}>
        <div style={{
            background: '#fff',
            width: '60px',
            height: '60px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
            border: '1px solid #eee',
            flexShrink: 0
        }}>
            {icon}
        </div>
        <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{title}</h3>
            <p style={{ color: '#666', lineHeight: 1.5, fontSize: '0.95rem' }}>{desc}</p>
        </div>
    </div>
);

export default About;

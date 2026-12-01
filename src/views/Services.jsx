'use client';

import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Monitor, Smartphone, Code, Megaphone, CheckCircle2, ArrowRight } from 'lucide-react';
import CTA from '../components/CTA';
import Clients from '../components/Clients';



const Services = () => {
    const services = [
        {
            icon: <Monitor size={48} color="#111" />,
            title: "Website Design & Development",
            desc: "High-performing websites that turn visitors into customers. Clean, fast, mobile-first, and conversion-focused.",
            features: [
                "Custom Design & UI/UX",
                "Frontend Development (React, Vue, Modern JS)",
                "E-commerce (Shopify, WooCommerce)",
                "CMS Solutions (WordPress, Webflow)"
            ]
        },
        {
            icon: <Smartphone size={48} color="#111" />,
            title: "App Development",
            desc: "Native and cross-platform mobile apps that offer seamless user experiences and robust functionality.",
            features: [
                "iOS & Android Apps (React Native, Flutter)",
                "Custom UI/UX for Mobile",
                "App Store Submission & Optimization",
                "Maintenance & Updates"
            ]
        },
        {
            icon: <Code size={48} color="#111" />,
            title: "Custom Software Solutions",
            desc: "Tailored software to streamline your business operations and solve complex challenges.",
            features: [
                "SaaS Product Development",
                "CRM & ERP Integrations",
                "API Development & Integration",
                "Cloud Solutions (AWS, Azure)"
            ]
        },
        {
            icon: <Megaphone size={48} color="#111" />,
            title: "Digital Marketing & SEO",
            desc: "Data-driven strategies to increase your visibility, drive traffic, and grow your brand online.",
            features: [
                "Search Engine Optimization (SEO)",
                "Pay-Per-Click Advertising (PPC)",
                "Social Media Marketing",
                "Content Strategy & Copywriting"
            ]
        }
    ];

    return (
        <Motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            {/* Header */}
            <section className="section-padding services-hero">
                <div className="container" style={{ textAlign: 'center' }}>
                    <h1 className="services-hero-title">
                        Comprehensive Digital Solutions
                    </h1>
                    <p className="services-hero-desc">
                        From pixel-perfect websites to complex software ecosystems, we build the tools that power ambitious businesses.
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="section-padding">
                <div className="container">
                    <div className="services-grid">
                        {services.map((service, index) => (
                            <Motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="service-card"
                            >
                                <div className="service-icon-wrapper">
                                    {service.title === "Custom Software Solutions" ? <Monitor size={48} color="#111" /> : service.icon}
                                </div>
                                <h3 className="service-title">{service.title}</h3>
                                <p className="service-desc">
                                    {service.desc}
                                </p>
                                <ul className="feature-list">
                                    {service.features.map((feature, i) => (
                                        <li key={i} className="feature-item">
                                            <CheckCircle2 size={18} color="#10B981" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </Motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Industry Focus */}
            <section className="section-padding industry-section">
                <div className="container">
                    <h2 className="industry-title">Tailored for Your Industry</h2>
                    <div className="industry-tags">
                        {['Medical Clinics', 'Restaurants & Hospitality', 'Local Services', 'E-commerce', 'Startups', 'Real Estate'].map((item) => (
                            <span key={item} className="industry-tag">
                                {item}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Highlight Bar */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-container">
                        <div className="stat-item">
                            <h3 className="stat-value">100+</h3>
                            <p className="stat-label">Projects Delivered</p>
                        </div>
                        <div className="stat-item">
                            <h3 className="stat-value">98%</h3>
                            <p className="stat-label">Client Retention</p>
                        </div>
                        <div className="stat-item">
                            <h3 className="stat-value">24/7</h3>
                            <p className="stat-label">Support Available</p>
                        </div>
                    </div>
                </div>
            </section>

            <Clients />

            <CTA />
        </Motion.main>
    );
};

export default Services;

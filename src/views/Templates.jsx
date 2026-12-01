'use client';

import React from 'react';
import { motion as Motion } from 'framer-motion';
import TemplateShowcase from '../components/TemplateShowcase';
import CTA from '../components/CTA';
import Clients from '../components/Clients';


const Templates = () => {

    return (
        <Motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <section style={{
                padding: '8rem 0 4rem 0',
                background: '#f5f5f7',
                textAlign: 'center',
                minHeight: '80vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center'
            }}>
                <div className="container">
                    <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', marginBottom: '1rem', fontWeight: 700 }}>
                        Our Premium Templates
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: '#666', maxWidth: '600px', margin: '0 auto' }}>
                        Designed for conversion, speed, and aesthetics. Choose a base, and we'll customize it to fit your brand perfectly.
                    </p>
                </div>
            </section>

            {/* We reuse the component but might want to hide the header inside it if we could, 
                but for now let's just render it. The component has its own header "Premium Templates" 
                which might be redundant. 
                
                Actually, let's just render the TemplateShowcase. 
                If the user wants a full page, reusing the component is efficient.
            */}

            <div className="templates-showcase-wrap" style={{ marginTop: '-4rem' }}>
                <TemplateShowcase />
            </div>

            <Clients />

            <CTA />
        </Motion.main>
    );
};

export default Templates;

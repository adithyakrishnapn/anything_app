import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import TemplateShowcase from '../components/TemplateShowcase';
import CTA from '../components/CTA';
import Clients from '../components/Clients';
import { siteUrl } from '../helper/SiteHelper';


const Templates = () => {

    return (
        <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <Helmet>
                <title>Templates | Premium Website Templates | anythingventures</title>
                <meta
                    name="description"
                    content="Browse premium, conversion-optimized website templates designed for speed, aesthetics, and growth."
                />
                <meta
                    name="keywords"
                    content="website templates, premium templates, landing page templates, conversion focused design, fast websites, customizable templates"
                />
                <link rel="canonical" href={`${siteUrl}/templates`} />
                <meta property="og:title" content="Premium Templates | anythingventures" />
                <meta
                    property="og:description"
                    content="Conversion-focused templates built for speed, aesthetics, and brand customization."
                />
                <meta property="og:url" content={`${siteUrl}/templates`} />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="anythingventures" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Premium Templates | anythingventures" />
                <meta
                    name="twitter:description"
                    content="Conversion-focused templates built for speed, aesthetics, and brand customization."
                />
            </Helmet>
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
        </motion.main>
    );
};

export default Templates;

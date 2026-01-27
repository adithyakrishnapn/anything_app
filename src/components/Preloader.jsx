import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = ({ onLoadingComplete }) => {
    const [isPresent, setIsPresent] = useState(true);

    useEffect(() => {
        // Simulate loading time (e.g. 2 seconds)
        const timer = setTimeout(() => {
            setIsPresent(false);
            if (onLoadingComplete) onLoadingComplete();
        }, 2000);
        return () => clearTimeout(timer);
    }, [onLoadingComplete]);

    return (
        <AnimatePresence>
            {isPresent && (
                <motion.div
                    className="preloader"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -200, transition: { duration: 0.8, ease: "easeInOut" } }}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100vh',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: '#0a0a0a',
                        zIndex: 9999,
                        color: '#fff',
                        flexDirection: 'column'
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        style={{ marginBottom: '20px' }}
                    >
                        <h1 style={{ fontSize: '2rem', fontFamily: 'var(--font-main)', fontWeight: 300 }}>
                            ANYTHING<span style={{ fontWeight: 700 }}>VENTURES</span>
                        </h1>
                    </motion.div>

                    <motion.div
                        style={{
                            width: '200px',
                            height: '2px',
                            background: '#333',
                            position: 'relative',
                            overflow: 'hidden'
                        }}
                    >
                        <motion.div
                            style={{
                                width: '100%',
                                height: '100%',
                                background: '#fff',
                                position: 'absolute',
                                top: 0,
                                left: 0
                            }}
                            initial={{ x: '-100%' }}
                            animate={{ x: '0%' }}
                            transition={{ duration: 1.8, ease: "easeInOut" }}
                        />
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        style={{ marginTop: '15px', fontSize: '0.9rem', color: '#888' }}
                    >
                        Crafting your experience...
                    </motion.p>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Preloader;

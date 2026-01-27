import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Templates from './pages/Templates';
import BookDemo from './pages/BookDemo';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Preloader from './components/Preloader';

function App() {
    const [loading, setLoading] = useState(true);

    return (
        <div className="app">
            <AnimatePresence mode="wait">
                {loading && <Preloader onLoadingComplete={() => setLoading(false)} />}
            </AnimatePresence>

            {!loading && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <Navbar />
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/services" element={<Services />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/templates" element={<Templates />} />
                        <Route path="/book-demo" element={<BookDemo />} />
                        {/* Fallback route or templates route could be added here */}
                    </Routes>
                    <Footer />
                </motion.div>
            )}
        </div>
    );
}

export default App;
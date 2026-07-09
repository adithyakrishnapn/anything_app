import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Templates from './pages/Templates';
import BookDemo from './pages/BookDemo';
import AdminLogin from './pages/AdminLogin';
import NotFound from './pages/NotFound';
import Blogs from './pages/Blogs';
import Blog from './pages/Blog';
import AddBlog from './pages/AddBlog';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Preloader from './components/Preloader';
import ScrollToTop from './components/ScrollToTop';
import RouteAnalytics from './components/RouteAnalytics';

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
                    <ScrollToTop />
                    <RouteAnalytics />
                    <Navbar />
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/services" element={<Services />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/templates" element={<Templates />} />
                        <Route path="/book-demo" element={<BookDemo />} />
                        <Route path="/blogs" element={<Blogs />} />
                        <Route path="/blogs/:slug" element={<Blog />} />
                        <Route
                            path="/admin"
                            element={
                                <ProtectedRoute>
                                    <AdminDashboard />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/addblog"
                            element={
                                <ProtectedRoute>
                                    <AddBlog />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/addblog/:blogId"
                            element={
                                <ProtectedRoute>
                                    <AddBlog />
                                </ProtectedRoute>
                            }
                        />
                        <Route path="/adminlogin" element={<AdminLogin />} />
                        <Route path="*" element={<NotFound />} />
                        {/* Fallback route or templates route could be added here */}
                    </Routes>
                    <Footer />
                </motion.div>
            )}
        </div>
    );
}

export default App;
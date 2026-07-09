import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { apiPost } from '../lib/api';
import { clearAccessToken, isAuthed } from '../lib/auth';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const [authed, setAuthed] = useState(isAuthed());

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
        setAuthed(isAuthed());
    }, [location]);

    const handleLogout = async () => {
        try {
            await apiPost('/auth/logout');
        } catch (err) {
            // Ignore logout failures, continue to clear local state.
        } finally {
            clearAccessToken();
            setAuthed(false);
            navigate('/adminlogin');
        }
    };

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: 'About', path: '/about' },
        { name: 'Templates', path: '/templates' },
        { name: 'Blogs', path: '/blogs' },
    ];

    const navStyles = {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 1000,
        padding: scrolled ? '1rem 0' : '1.5rem 0',
        background: scrolled ? 'rgba(255, 255, 255, 0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        boxShadow: scrolled ? '0 4px 20px rgba(0,0,0,0.05)' : 'none',
        transition: 'all 0.3s ease'
    };

    const containerStyle = {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
    };

    const logoStyle = {
        fontSize: '1.5rem',
        fontWeight: 700,
        color: '#111',
        letterSpacing: '-0.5px'
    };

    return (
        <>
            <nav style={navStyles} className="navbar">
                <div style={containerStyle} className="navbar-container">
                    <NavLink to="/" style={logoStyle} className="navbar-logo">
                        anything<span style={{ fontWeight: 300 }}>ventures</span>
                    </NavLink>

                    {/* Desktop Menu */}
                    <ul style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desktop-menu">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <NavLink
                                    to={link.path}
                                    style={({ isActive }) => ({
                                        color: isActive ? '#111' : '#666',
                                        fontWeight: 500,
                                        fontSize: '0.95rem',
                                        transition: 'color 0.2s'
                                    })}
                                >
                                    {link.name}
                                </NavLink>
                            </li>
                        ))}
                        {authed ? (
                            <>
                                <NavLink to="/admin" className="navbar-admin-link">
                                    Dashboard
                                </NavLink>
                                <button type="button" className="navbar-logout-button" onClick={handleLogout}>
                                    Logout
                                </button>
                            </>
                        ) : (
                            <NavLink to="/book-demo" style={{ textDecoration: 'none' }}>
                                <button style={{
                                    background: '#111',
                                    color: '#fff',
                                    padding: '0.8rem 1.5rem',
                                    borderRadius: '50px',
                                    fontSize: '0.9rem',
                                    fontWeight: 500,
                                    transition: 'transform 0.2s',
                                    cursor: 'pointer'
                                }}
                                    onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
                                    onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                                >
                                    Get Started
                                </button>
                            </NavLink>
                        )}
                    </ul>

                    {/* Mobile Toggle */}
                    <div className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} style={{ cursor: 'pointer', color: '#111' }}>
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </div>
                </div>
            </nav>

            <style>{`
                @media (max-width: 768px) {
                    .desktop-menu { display: none !important; }
                    .mobile-toggle { display: block !important; }
                }
                @media (min-width: 769px) {
                    .mobile-toggle { display: none !important; }
                }
            `}</style>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.2 }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100vh',
                            background: '#fff',
                            zIndex: 999,
                            paddingTop: '80px',
                            paddingLeft: '2rem',
                            paddingRight: '2rem'
                        }}
                    >
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <NavLink
                                        to={link.path}
                                        onClick={() => setIsOpen(false)}
                                        style={({ isActive }) => ({
                                            fontSize: '1.5rem',
                                            fontWeight: 600,
                                            color: isActive ? '#111' : '#888',
                                            display: 'block'
                                        })}
                                    >
                                        {link.name}
                                    </NavLink>
                                </li>
                            ))}
                            {authed && (
                                <li>
                                    <NavLink
                                        to="/admin"
                                        onClick={() => setIsOpen(false)}
                                        style={{
                                            fontSize: '1.5rem',
                                            fontWeight: 600,
                                            color: '#111',
                                            display: 'block'
                                        }}
                                    >
                                        Dashboard
                                    </NavLink>
                                </li>
                            )}
                            <div style={{ paddingTop: '2rem', borderTop: '1px solid #f0f0f0', width: '100%' }}>
                                {authed ? (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsOpen(false);
                                            handleLogout();
                                        }}
                                        style={{
                                            width: '100%',
                                            background: '#fee2e2',
                                            color: '#b91c1c',
                                            padding: '1rem',
                                            borderRadius: '12px',
                                            fontSize: '1.1rem',
                                            fontWeight: 600,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '10px'
                                        }}
                                    >
                                        Logout
                                    </button>
                                ) : (
                                    <NavLink to="/book-demo" onClick={() => setIsOpen(false)} style={{ textDecoration: 'none' }}>
                                        <button style={{
                                            width: '100%',
                                            background: '#111',
                                            color: '#fff',
                                            padding: '1rem',
                                            borderRadius: '12px',
                                            fontSize: '1.1rem',
                                            fontWeight: 600,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '10px'
                                        }}>
                                            Get Started <ArrowRight size={20} />
                                        </button>
                                    </NavLink>
                                )}
                            </div>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;

'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { apiPost } from '../lib/api';
import { apiGet } from '../lib/api';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();
    const router = useRouter();
    const [authed, setAuthed] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
        if (!pathname.startsWith('/admin')) return;
        apiGet('/auth/me')
            .then((data) => setAuthed(['admin', 'editor'].includes(data?.user?.role)))
            .catch(() => setAuthed(false));
    }, [pathname]);

    const handleLogout = async () => {
        try {
            await apiPost('/auth/logout');
        } catch (error) {
            console.warn('Logout request failed.', error);
        } finally {
            setAuthed(false);
            router.replace('/adminlogin');
        }
    };

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: 'About', path: '/about' },
        { name: 'Case studies', path: '/case-studies' },
        { name: 'Blog', path: '/blog' },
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
            <header className="site-header">
            <nav style={navStyles} className="navbar">
                <div style={containerStyle} className="navbar-container">
                    <Link href="/" style={logoStyle} className="navbar-logo">
                        anything<span style={{ fontWeight: 300 }}>ventures</span>
                    </Link>

                    {/* Desktop Menu */}
                    <ul style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desktop-menu">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <Link
                                    href={link.path}
                                    aria-current={pathname === link.path ? 'page' : undefined}
                                    style={{
                                        color: pathname === link.path ? '#111' : '#666',
                                        fontWeight: 500,
                                        fontSize: '0.95rem',
                                        transition: 'color 0.2s'
                                    }}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                        {authed ? (
                            <>
                                <Link href="/admin" className="navbar-admin-link">
                                    Dashboard
                                </Link>
                                <button type="button" className="navbar-logout-button" onClick={handleLogout}>
                                    Logout
                                </button>
                            </>
                        ) : (
                            <Link href="/book-demo" style={{ textDecoration: 'none' }}>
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
                            </Link>
                        )}
                    </ul>

                    {/* Mobile Toggle */}
                    <button className="mobile-toggle" type="button" aria-label="Toggle menu" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)} style={{ cursor: 'pointer', color: '#111' }}>
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>
            </header>

            <style>{`
                @media (max-width: 768px) {
                    .desktop-menu { display: none !important; }
                    .mobile-toggle { display: block !important; }
                }
                @media (min-width: 769px) {
                    .mobile-toggle { display: none !important; }
                }
                @keyframes mobile-menu-enter {
                    from { opacity: 0; transform: translateY(-20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @media (prefers-reduced-motion: no-preference) {
                    .mobile-menu-overlay { animation: mobile-menu-enter 0.2s ease-out; }
                }
            `}</style>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div
                    className="mobile-menu-overlay"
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
                                    <Link
                                        href={link.path}
                                        onClick={() => setIsOpen(false)}
                                        aria-current={pathname === link.path ? 'page' : undefined}
                                        style={{
                                            fontSize: '1.5rem',
                                            fontWeight: 600,
                                            color: pathname === link.path ? '#111' : '#888',
                                            display: 'block'
                                        }}
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                            {authed && (
                                <li>
                                    <Link
                                        href="/admin"
                                        onClick={() => setIsOpen(false)}
                                        style={{
                                            fontSize: '1.5rem',
                                            fontWeight: 600,
                                            color: '#111',
                                            display: 'block'
                                        }}
                                    >
                                        Dashboard
                                    </Link>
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
                                    <Link href="/book-demo" onClick={() => setIsOpen(false)} style={{ textDecoration: 'none' }}>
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
                                    </Link>
                                )}
                            </div>
                        </ul>
                </div>
            )}
        </>
    );
};

export default Navbar;

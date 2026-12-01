import React from 'react';
import Link from 'next/link';
import { Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h3 className="footer-brand-title">ANYTHING<span>VENTURES</span></h3>
                        <p className="footer-brand-desc">
                            Helping small businesses grow with premium, high-converting websites using modern web technologies.
                        </p>
                    </div>

                    <div>
                        <h4 className="footer-heading">Services</h4>
                        <ul className="footer-links">
                            <li><Link href="/services">Web Design</Link></li>
                            <li><Link href="/services">Development</Link></li>
                            <li><Link href="/services">SEO Optimization</Link></li>
                            <li><Link href="/services">Maintenance</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="footer-heading">Company</h4>
                        <ul className="footer-links">
                            <li><Link href="/about">About Us</Link></li>
                            <li><Link href="/">Our Process</Link></li>
                            <li><Link href="/templates">Templates</Link></li>
                            <li><Link href="/book-demo">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="footer-heading">Contact</h4>
                        <ul className="footer-links">
                            <li className="footer-contact-item">
                                <Mail size={16} /> anythingventures.info@gmail.com
                            </li>
                            {/* <li className="social-links">
                                <a href="#" className="social-link"><Instagram size={20} /></a>
                                <a href="#" className="social-link"><Twitter size={20} /></a>
                                <a href="#" className="social-link"><Linkedin size={20} /></a>
                            </li> */}
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    &copy; {new Date().getFullYear()} Anything Ventures. All rights reserved. Built for Growth.
                </div>
            </div>
        </footer>
    );
};

export default Footer;

import React from 'react';
import Link from 'next/link';
import { Mail } from 'lucide-react';

const Footer = ({ contactEmail = 'anythingventures.info@gmail.com', contactPhone, socialLinks = {} }) => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h3 className="footer-brand-title">ANYTHING<span>VENTURES</span></h3>
                        <p className="footer-brand-desc">
                            Custom software for business operations, SaaS products for founders, and websites when they are the right tool.
                        </p>
                    </div>

                    <div>
                        <h4 className="footer-heading">Services</h4>
                        <ul className="footer-links">
                            <li><Link href="/services/custom-software-development">Custom software</Link></li>
                            <li><Link href="/services/saas-development">SaaS development</Link></li>
                            <li><Link href="/services/crm-development">CRM development</Link></li>
                            <li><Link href="/services/inventory-management-software">Inventory software</Link></li>
                            <li><Link href="/services/website-development">Website development</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="footer-heading">Company</h4>
                        <ul className="footer-links">
                            <li><Link href="/about">About Us</Link></li>
                            <li><Link href="/case-studies">Case studies</Link></li>
                            <li><Link href="/blog">Blog</Link></li>
                            <li><Link href="/contact">Contact</Link></li>
                            <li><Link href="/privacy-policy">Privacy policy</Link></li>
                            <li><Link href="/terms">Terms of use</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="footer-heading">Contact</h4>
                        <ul className="footer-links">
                            <li className="footer-contact-item">
                                <Mail size={16} /> <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                            </li>
                            {contactPhone && <li><a href={`tel:${contactPhone.replace(/[^\d+]/g, '')}`}>{contactPhone}</a></li>}
                            {Object.entries(socialLinks).map(([network, url]) => (
                                <li key={network}><a href={url} rel="noopener noreferrer">{network}</a></li>
                            ))}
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

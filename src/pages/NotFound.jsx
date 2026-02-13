import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
    return (
        <section className="not-found section-padding">
            <div className="not-found-shell">
                <div className="not-found-card">
                    <p className="not-found-kicker">404 Error</p>
                    <h1 className="not-found-title">This page wandered off.</h1>
                    <p className="not-found-subtitle">
                        The link may be outdated or the page moved. Let us guide you back to the main site.
                    </p>
                    <div className="not-found-actions">
                        <Link className="not-found-primary" to="/">
                            Back to Home
                        </Link>
                        <Link className="not-found-secondary" to="/services">
                            View Services
                        </Link>
                    </div>
                    <div className="not-found-meta">
                        <div>
                            <span className="not-found-meta-value">120+</span>
                            <span className="not-found-meta-label">Projects shipped</span>
                        </div>
                        <div>
                            <span className="not-found-meta-value">48 hrs</span>
                            <span className="not-found-meta-label">Avg turnaround</span>
                        </div>
                        <div>
                            <span className="not-found-meta-value">5.0</span>
                            <span className="not-found-meta-label">Client rating</span>
                        </div>
                    </div>
                </div>
                <div className="not-found-graphic">
                    <div className="not-found-orbit">
                        <div className="not-found-orbit-core" />
                        <div className="not-found-orbit-ring" />
                        <div className="not-found-orbit-ring ring-alt" />
                    </div>
                    <p className="not-found-graphic-text">Lost in the build?</p>
                </div>
            </div>
        </section>
    );
}

export default NotFound;

import React from 'react';
import Link from 'next/link';

function NotFound() {
    return (
        <main className="not-found section-padding">
            <div className="not-found-shell">
                <div className="not-found-card">
                    <p className="not-found-kicker">404 Error</p>
                    <h1 className="not-found-title">This page wandered off.</h1>
                    <p className="not-found-subtitle">
                        The link may be outdated or the page moved. Let us guide you back to the main site.
                    </p>
                    <div className="not-found-actions">
                        <Link className="not-found-primary" href="/">
                            Back to Home
                        </Link>
                        <Link className="not-found-secondary" href="/services">
                            View Services
                        </Link>
                    </div>
                    <div className="not-found-meta">
                        <Link href="/case-studies">Browse verified project details</Link>
                        <Link href="/blog">Read the blog</Link>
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
        </main>
    );
}

export default NotFound;

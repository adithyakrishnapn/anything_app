'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiDelete, apiGet } from '../lib/api';
import { siteUrl } from '../helper/SiteHelper';

const PAGE_LIMIT = 50;

function Blogs({ initialPosts, initialTotal, initialLimit, initialError = '' }) {
    const [posts, setPosts] = useState(initialPosts);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(initialError);
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(initialTotal);
    const [limit, setLimit] = useState(initialLimit || PAGE_LIMIT);
    const [canAddPost, setCanAddPost] = useState(false);

    useEffect(() => {
        apiGet('/auth/me')
            .then((data) => setCanAddPost(['admin', 'editor'].includes(data?.user?.role)))
            .catch(() => setCanAddPost(false));
    }, []);

    useEffect(() => {
        if (page === 1) {
            setPosts(initialPosts);
            setTotal(initialTotal);
            setLimit(initialLimit || PAGE_LIMIT);
            setError(initialError);
            setLoading(false);
            return undefined;
        }

        let cancelled = false;
        const loadBlogs = async () => {
            setLoading(true);
            setError('');

            try {
                const data = await apiGet(`/blogs?page=${page}&limit=${PAGE_LIMIT}`);
                const items = Array.isArray(data?.items)
                    ? data.items
                    : Array.isArray(data)
                      ? data
                      : [];

                if (!cancelled) {
                    setPosts(items.filter((post) => post.status === 'published' && post.slug));
                    setTotal(Number(data?.total || items.length));
                    setLimit(Number(data?.limit || PAGE_LIMIT));
                }
            } catch (err) {
                if (!cancelled) setError(err?.message || 'Unable to load blog posts.');
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        loadBlogs();
        return () => {
            cancelled = true;
        };
    }, [initialError, initialLimit, initialPosts, initialTotal, page]);

    const structuredData = {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'Anything Ventures Blog',
        description:
            'Insights on web design, conversion strategy, and launch-ready builds from Anything Ventures.',
        url: `${siteUrl}/blogs`
    };

    const totalPages = Math.max(1, Math.ceil(total / Math.max(limit, 1)));
    const canGoPrevious = page > 1;
    const canGoNext = page < totalPages;

    const goToPreviousPage = () => {
        if (!canGoPrevious) return;
        setPage((current) => Math.max(1, current - 1));
    };

    const goToNextPage = () => {
        if (!canGoNext) return;
        setPage((current) => current + 1);
    };

    const handleDelete = async (postId) => {
        const confirmed = window.confirm('Delete this blog post? This cannot be undone.');
        if (!confirmed) return;

        try {
            await apiDelete(`/blogs/${postId}`);
            setPosts((prev) => prev.filter((post) => (post._id || post.id) !== postId));
        } catch (err) {
            setError(err?.message || 'Unable to delete the post.');
        }
    };

    return (
        <main className="blogs-page">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            />
            <section className="blogs-hero">
                <div className="blogs-hero-content">
                    <p className="blogs-kicker">Anything Ventures Journal</p>
                    <h1 className="blogs-title">Stories, systems, and launch notes.</h1>
                    <p className="blogs-subtitle">
                        Explore the ideas behind our design process, conversion strategy, and the playbooks we use
                        to ship high-performing websites.
                    </p>
                    <div className="blogs-hero-actions">
                        <Link className="blogs-primary" href="/book-demo">
                            Book a demo
                        </Link>
                        <Link className="blogs-secondary" href="/services">
                            Explore services
                        </Link>
                    </div>
                </div>
                <div className="blogs-hero-card">
                    <p className="blogs-feature-kicker">Featured</p>
                    <h2 className="blogs-feature-title">From idea to launch in 14 days</h2>
                    <p className="blogs-feature-text">
                        Our sprint model blends strategy, design, and development into one focused two-week
                        collaboration.
                    </p>
                    <div className="blogs-feature-meta">
                        <span>Strategy</span>
                        <span>February 10, 2026</span>
                        <span>7 min read</span>
                    </div>
                </div>
            </section>

            <section className="blogs-grid-section">
                <div className="blogs-grid-header">
                    <div>
                        <p className="blogs-kicker">Latest posts</p>
                        <h2 className="blogs-grid-title">Fresh ideas from the team</h2>
                    </div>
                    {canAddPost && (
                        <Link className="blogs-secondary" href="/addblog">
                            Add a post
                        </Link>
                    )}
                </div>
                {loading ? (
                    <div className="blogs-grid-loading">Loading posts...</div>
                ) : error ? (
                    <div className="blogs-grid-error">{error}</div>
                ) : (
                    <>
                        {posts.length === 0 ? (
                            <div className="blogs-grid-loading">No posts found.</div>
                        ) : (
                            <div className="blogs-grid">
                                {posts.map((post) => (
                                    <article className="blogs-card" key={post.id || post._id || post.slug}>
                                        {(post.slug && (
                                            <Link className="blogs-card-link" href={`/blogs/${post.slug}`}>
                                                <header>
                                                    <p className="blogs-card-category">
                                                        {post.category || post.status || 'Insights'}
                                                    </p>
                                                    <h3 className="blogs-card-title">{post.title}</h3>
                                                </header>
                                                <p className="blogs-card-excerpt">{post.excerpt}</p>
                                                <div className="blogs-card-meta">
                                                    <time dateTime={post.publishedAt || post.createdAt}>
                                                        {(post.publishedAt || post.createdAt || '')
                                                            .toString()
                                                            .slice(0, 10)}
                                                    </time>
                                                    <span>{post.readTime || '5 min read'}</span>
                                                </div>
                                            </Link>
                                        )) || (
                                            <div className="blogs-card-link">
                                                <header>
                                                    <p className="blogs-card-category">
                                                        {post.category || post.status || 'Insights'}
                                                    </p>
                                                    <h3 className="blogs-card-title">{post.title}</h3>
                                                </header>
                                                <p className="blogs-card-excerpt">{post.excerpt}</p>
                                                <div className="blogs-card-meta">
                                                    <time dateTime={post.publishedAt || post.createdAt}>
                                                        {(post.publishedAt || post.createdAt || '')
                                                            .toString()
                                                            .slice(0, 10)}
                                                    </time>
                                                    <span>{post.readTime || '5 min read'}</span>
                                                </div>
                                            </div>
                                        )}
                                        {canAddPost && (post._id || post.id) && (
                                            <div className="blogs-admin-actions">
                                                <Link
                                                    className="blogs-admin-button is-edit"
                                                    href={`/addblog/${post._id || post.id}`}
                                                >
                                                    Edit
                                                </Link>
                                                <button
                                                    className="blogs-admin-button is-danger"
                                                    type="button"
                                                    onClick={() => handleDelete(post._id || post.id)}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        )}
                                    </article>
                                ))}
                            </div>
                        )}

                        {total > limit && (
                            <div className="blogs-pagination" aria-label="Blog pagination">
                                <p className="blogs-pagination-info">
                                    Page {page} of {totalPages} • {total} total posts
                                </p>
                                <div className="blogs-pagination-controls">
                                    <button
                                        className="blogs-pagination-button"
                                        type="button"
                                        onClick={goToPreviousPage}
                                        disabled={!canGoPrevious}
                                    >
                                        Previous
                                    </button>
                                    <button
                                        className="blogs-pagination-button"
                                        type="button"
                                        onClick={goToNextPage}
                                        disabled={!canGoNext}
                                    >
                                        Next
                                    </button>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </section>
        </main>
    );
}

export default Blogs;

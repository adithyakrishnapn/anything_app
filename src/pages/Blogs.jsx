import React, { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useLocation } from 'react-router-dom';
import { apiDelete, apiGet } from '../lib/api';
import { isAuthed } from '../lib/auth';

function Blogs() {
    const location = useLocation();
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const siteUrl = useMemo(() => {
        return import.meta.env.VITE_SITE_URL || window.location.origin;
    }, []);

    useEffect(() => {
        const loadBlogs = async () => {
            setLoading(true);
            setError('');

            try {
                const data = await apiGet('/blogs');
                setPosts(data?.items || data || []);
            } catch (err) {
                setError(err?.message || 'Unable to load blog posts.');
            } finally {
                setLoading(false);
            }
        };

        loadBlogs();
    }, [location.pathname]);

    const structuredData = {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'Anything Ventures Blog',
        description:
            'Insights on web design, conversion strategy, and launch-ready builds from Anything Ventures.',
        url: `${siteUrl}${location.pathname}`
    };

    const [canAddPost, setCanAddPost] = useState(isAuthed());

    useEffect(() => {
        setCanAddPost(isAuthed());
    }, [location.pathname]);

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
            <Helmet>
                <title>Blogs | Anything Ventures</title>
                <meta
                    name="description"
                    content="Browse insights on web design, conversion strategy, and launch-ready builds from Anything Ventures."
                />
                <link rel="canonical" href={`${siteUrl}${location.pathname}`} />
                <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
            </Helmet>
            <section className="blogs-hero">
                <div className="blogs-hero-content">
                    <p className="blogs-kicker">Anything Ventures Journal</p>
                    <h1 className="blogs-title">Stories, systems, and launch notes.</h1>
                    <p className="blogs-subtitle">
                        Explore the ideas behind our design process, conversion strategy, and the playbooks we use
                        to ship high-performing websites.
                    </p>
                    <div className="blogs-hero-actions">
                        <Link className="blogs-primary" to="/book-demo">
                            Book a demo
                        </Link>
                        <Link className="blogs-secondary" to="/services">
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
                        <Link className="blogs-secondary" to="/addblog">
                            Add a post
                        </Link>
                    )}
                </div>
                {loading ? (
                    <div className="blogs-grid-loading">Loading posts...</div>
                ) : error ? (
                    <div className="blogs-grid-error">{error}</div>
                ) : (
                    <div className="blogs-grid">
                        {posts.map((post) => (
                            <article className="blogs-card" key={post.id || post._id || post.slug}>
                                {(post.slug && (
                                    <Link className="blogs-card-link" to={`/blogs/${post.slug}`}>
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
                                            to={`/addblog/${post._id || post.id}`}
                                            state={{ post }}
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
            </section>
        </main>
    );
}

export default Blogs;

import React, { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useLocation, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { apiGet } from '../lib/api';

function Blog() {
    const { slug } = useParams();
    const location = useLocation();
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const siteUrl = useMemo(() => {
        return import.meta.env.VITE_SITE_URL || window.location.origin;
    }, []);

    useEffect(() => {
        const loadBlog = async () => {
            if (!slug) {
                setError('Missing blog slug.');
                setLoading(false);
                return;
            }

            setLoading(true);
            setError('');

            try {
                const data = await apiGet(`/blogs/${slug}`);
                setBlog(data?.blog || data || null);
            } catch (err) {
                setError(err?.message || 'Unable to load blog post.');
            } finally {
                setLoading(false);
            }
        };

        loadBlog();
    }, [slug]);

    const metaTitle = blog?.seoTitle || blog?.title || 'Blog';
    const metaDescription = blog?.seoDescription || blog?.excerpt || 'Blog post from Anything Ventures.';
    const canonicalUrl = `${siteUrl}${location.pathname}`;

    const formattedDate = useMemo(() => {
        const source = blog?.publishedAt || blog?.createdAt;
        if (!source) return '';
        const date = new Date(source);
        if (Number.isNaN(date.getTime())) return '';
        return date.toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }, [blog]);

    return (
        <main className="blog-detail">
            <Helmet>
                <title>{metaTitle} | Anything Ventures</title>
                <meta name="description" content={metaDescription} />
                <link rel="canonical" href={canonicalUrl} />
            </Helmet>

            <section className="blog-detail-hero">
                <div className="blog-detail-shell">
                    <Link className="blog-back-link" to="/blogs">
                        Back to blogs
                    </Link>
                    <p className="blog-detail-kicker">{blog?.status || 'Insight'}</p>
                    <h1 className="blog-detail-title">
                        {loading ? 'Loading blog post...' : blog?.title || 'Blog post'}
                    </h1>
                    <div className="blog-detail-meta">
                        {formattedDate && <span>{formattedDate}</span>}
                        {blog?.tags?.length ? <span>{blog.tags.join(', ')}</span> : null}
                    </div>
                </div>
            </section>

            <section className="blog-detail-body">
                <div className="blog-detail-shell">
                    {loading ? (
                        <div className="blog-detail-loading">Loading content...</div>
                    ) : error ? (
                        <div className="blog-detail-error">{error}</div>
                    ) : (
                        <>
                            {blog?.coverImage && (
                                <img
                                    className="blog-detail-cover"
                                    src={blog.coverImage}
                                    alt={blog.title || 'Blog cover'}
                                    loading="lazy"
                                />
                            )}
                            <p className="blog-detail-excerpt">{blog?.excerpt}</p>
                            <ReactMarkdown className="blog-detail-content">
                                {blog?.content || ''}
                            </ReactMarkdown>
                        </>
                    )}
                </div>
            </section>
        </main>
    );
}

export default Blog;

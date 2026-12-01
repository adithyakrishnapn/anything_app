import React from 'react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import { siteUrl } from '../helper/SiteHelper';

function Blog({ blog }) {
    const sourceDate = blog.publishedAt || blog.createdAt;
    const parsedDate = sourceDate ? new Date(sourceDate) : null;
    const formattedDate =
        parsedDate && !Number.isNaN(parsedDate.getTime())
            ? parsedDate.toLocaleDateString(undefined, {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
              })
            : '';
    const structuredData = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: blog.title,
        description: blog.seoDescription || blog.excerpt,
        datePublished: blog.publishedAt || blog.createdAt,
        dateModified: blog.updatedAt || blog.publishedAt || blog.createdAt,
        mainEntityOfPage: `${siteUrl}/blogs/${encodeURIComponent(blog.slug)}`,
        image: blog.coverImage || undefined
    };
    const structuredDataJson = JSON.stringify(structuredData).replace(/</g, '\\u003c');

    return (
        <main className="blog-detail">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: structuredDataJson }}
            />
            <section className="blog-detail-hero">
                <div className="blog-detail-shell">
                    <Link className="blog-back-link" href="/blogs">
                        Back to blogs
                    </Link>
                    <p className="blog-detail-kicker">{blog.status || 'Insight'}</p>
                    <h1 className="blog-detail-title">{blog.title || 'Blog post'}</h1>
                    <div className="blog-detail-meta">
                        {formattedDate && <time dateTime={sourceDate}>{formattedDate}</time>}
                        {blog.tags?.length ? <span>{blog.tags.join(', ')}</span> : null}
                    </div>
                </div>
            </section>

            <section className="blog-detail-body">
                <div className="blog-detail-shell">
                    {blog.coverImage && (
                        <img
                            className="blog-detail-cover"
                            src={blog.coverImage}
                            alt={blog.title || 'Blog cover'}
                            loading="eager"
                            fetchPriority="high"
                            decoding="async"
                        />
                    )}
                    {blog.excerpt && <p className="blog-detail-excerpt">{blog.excerpt}</p>}
                    <div className="blog-detail-content">
                        <ReactMarkdown>{blog.content || ''}</ReactMarkdown>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default Blog;

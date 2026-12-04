import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import { notFound, permanentRedirect } from 'next/navigation';
import Breadcrumbs from '../../../src/components/Breadcrumbs';
import JsonLd from '../../../src/components/JsonLd';
import { createMetadata, SITE_URL } from '../../../src/lib/seo';
import { getBlogPage, getPublishedBlogBySlug } from '../../../src/lib/server-api';

export const dynamic = 'force-dynamic';

function getWordCount(content = '') {
    return content.trim().split(/\s+/).filter(Boolean).length;
}

function getHeadings(content = '') {
    return content
        .split('\n')
        .filter((line) => /^#{2,3}\s+/.test(line))
        .map((line) => {
            const level = line.match(/^#+/)[0].length;
            const title = line.replace(/^#{2,3}\s+/, '').trim();
            const id = title.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-');
            return { level, title, id };
        });
}

async function loadBlog(slug) {
    const blog = await getPublishedBlogBySlug(slug);
    if (blog?.redirectTo) permanentRedirect(blog.redirectTo);
    if (blog && blog.slug !== slug) permanentRedirect(`/blog/${blog.slug}`);
    return blog;
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const blog = await loadBlog(slug);
    if (!blog) {
        return createMetadata({
            title: 'Article Not Found | Anything Ventures',
            description: 'This article could not be found.',
            path: `/blog/${slug}`,
            noindex: true
        });
    }

    const canonical = blog.canonicalOverride || `${SITE_URL}/blog/${encodeURIComponent(blog.slug)}`;
    return {
        ...createMetadata({
            title: blog.seoTitle || blog.title,
            description: blog.seoDescription || blog.excerpt || blog.title,
            path: `/blog/${blog.slug}`,
            image: blog.ogImage || blog.coverImage || undefined,
            noindex: blog.noindex
        }),
        alternates: {
            canonical,
            languages: { 'en-IN': canonical }
        },
        openGraph: {
            ...createMetadata({
                title: blog.seoTitle || blog.title,
                description: blog.seoDescription || blog.excerpt || blog.title,
                path: `/blog/${blog.slug}`,
                image: blog.ogImage || blog.coverImage || undefined
            }).openGraph,
            type: 'article',
            publishedTime: blog.publishedAt || blog.createdAt,
            modifiedTime: blog.updatedAt || blog.publishedAt || blog.createdAt
        }
    };
}

export default async function BlogPostPage({ params }) {
    const { slug } = await params;
    const blog = await loadBlog(slug);
    if (!blog) notFound();

    const wordCount = getWordCount(blog.content);
    const readingTime = blog.readingTime || Math.max(1, Math.ceil(wordCount / 220));
    const headings = wordCount > 1000 ? getHeadings(blog.content) : [];
    const authorName = blog.authorName || 'Anything Ventures Editorial Team';
    const publishedAt = blog.publishedAt || blog.createdAt;
    const image = blog.ogImage || blog.coverImage || `${SITE_URL}/opengraph-image`;
    const canonical = blog.canonicalOverride || `${SITE_URL}/blog/${encodeURIComponent(blog.slug)}`;
    const articleData = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: blog.title,
        description: blog.seoDescription || blog.excerpt,
        author: { '@type': 'Organization', name: authorName },
        datePublished: publishedAt,
        dateModified: blog.updatedAt || publishedAt,
        image,
        mainEntityOfPage: canonical,
        url: canonical
    };
    const relatedPage = await getBlogPage(1, 8, blog.category);
    const relatedPosts = relatedPage.items.filter((post) => post.slug !== blog.slug).slice(0, 3);
    const faqData = blog.faqs?.length ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: blog.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer }
        }))
    } : null;
    const categoryPath = blog.category
        ? `/blog/category/${encodeURIComponent(blog.category.toLowerCase().replace(/\s+/g, '-'))}`
        : '/blog';

    return (
        <main className="service-page section-padding">
            <article className="container article-container">
                <Breadcrumbs items={[
                    { label: 'Home', href: '/' },
                    { label: 'Blog', href: '/blog' },
                    { label: blog.category || blog.title, href: categoryPath },
                    { label: blog.title, href: `/blog/${blog.slug}` }
                ]} />
                <JsonLd data={articleData} />
                {faqData && <JsonLd data={faqData} />}
                <header className="article-header">
                    {blog.category && <Link href={categoryPath}>{blog.category}</Link>}
                    <h1>{blog.title}</h1>
                    <p>{blog.excerpt}</p>
                    <div className="article-byline">
                        <span>By {authorName}</span>
                        {publishedAt && <time dateTime={publishedAt}>{new Date(publishedAt).toLocaleDateString('en-IN')}</time>}
                        <span>{readingTime} min read</span>
                    </div>
                </header>
                {blog.coverImage && (
                    <img
                        className="article-featured-image"
                        src={blog.coverImage}
                        width="1200"
                        height="630"
                        alt={blog.featuredImageAlt || `${blog.title} featured image`}
                        fetchPriority="high"
                        decoding="async"
                    />
                )}
                {headings.length > 0 && (
                    <nav className="article-toc" aria-label="Table of contents">
                        <h2>In this article</h2>
                        <ol>
                            {headings.map((heading) => (
                                <li key={`${heading.id}-${heading.level}`} className={`toc-level-${heading.level}`}>
                                    <a href={`#${heading.id}`}>{heading.title}</a>
                                </li>
                            ))}
                        </ol>
                    </nav>
                )}
                <div className="article-content">
                    <ReactMarkdown
                        skipHtml
                        components={{
                            h2: ({ children }) => {
                                const title = String(children);
                                const id = title.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-');
                                return <h2 id={id}>{children}</h2>;
                            },
                            h3: ({ children }) => {
                                const title = String(children);
                                const id = title.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-');
                                return <h3 id={id}>{children}</h3>;
                            }
                        }}
                    >
                        {blog.content}
                    </ReactMarkdown>
                </div>
                <aside className="article-internal-links">
                    <h2>Related resources</h2>
                    <ul>
                        <li><Link href="/services/custom-software-development">Custom software development</Link></li>
                        <li><Link href="/services/saas-development">SaaS product development</Link></li>
                        <li><Link href="/services/crm-development">CRM development</Link></li>
                        <li><Link href="/services/inventory-management-software">Inventory management software</Link></li>
                        <li><Link href="/contact">Discuss a software project</Link></li>
                        {(blog.relatedLinks || []).map((link) => (
                            <li key={`${link.href}-${link.label}`}><Link href={link.href}>{link.label}</Link></li>
                        ))}
                    </ul>
                </aside>
                <section className="article-author-box">
                    <h2>About the author</h2>
                    <p>{authorName} writes about software projects, product decisions, and business workflows.</p>
                </section>
                {blog.faqs?.length > 0 && (
                    <section className="article-faq">
                        <h2>Frequently asked questions</h2>
                        {blog.faqs.map((faq) => (
                            <article key={faq.question}>
                                <h3>{faq.question}</h3>
                                <p>{faq.answer}</p>
                            </article>
                        ))}
                    </section>
                )}
                {relatedPosts.length > 0 && (
                    <section className="article-related">
                        <h2>Related posts</h2>
                        <ul>
                            {relatedPosts.map((post) => (
                                <li key={post.slug}><Link href={`/blog/${post.slug}`}>{post.title}</Link></li>
                            ))}
                        </ul>
                    </section>
                )}
            </article>
        </main>
    );
}

import Link from 'next/link';
import Breadcrumbs from '../../src/components/Breadcrumbs';
import { createMetadata } from '../../src/lib/seo';
import { getBlogPage } from '../../src/lib/server-api';

export const dynamic = 'force-dynamic';
const PAGE_SIZE = 12;

function descriptionForPage(page) {
    return page === 1
        ? 'Practical guides on custom software, SaaS MVPs, business workflows, and web application development from Anything Ventures in India for growing teams.'
        : `Page ${page} of practical guides on custom software, SaaS MVPs, business workflows, and web application development from Anything Ventures for growing teams.`;
}

export async function generateMetadata({ searchParams }) {
    const { page: rawPage } = (await searchParams) || {};
    const page = Math.max(1, Number(rawPage) || 1);
    const title = page === 1
        ? 'Business Software Insights and Guides | Anything Ventures'
        : `Business Software Insights: Page ${page} | Anything Ventures`;
    return createMetadata({
        title,
        description: descriptionForPage(page),
        path: page === 1 ? '/blog' : `/blog?page=${page}`
    });
}

export default async function BlogIndexPage({ searchParams }) {
    const { page: rawPage } = (await searchParams) || {};
    const page = Math.max(1, Number(rawPage) || 1);
    const data = await getBlogPage(page, PAGE_SIZE);
    const totalPages = Math.max(1, Math.ceil(data.total / PAGE_SIZE));
    const posts = data.items;
    const categories = [...new Set(posts.map((post) => post.category).filter(Boolean))];

    return (
        <main className="service-page section-padding">
            <div className="container">
                <Breadcrumbs items={[
                    { label: 'Home', href: '/' },
                    { label: 'Blog', href: '/blog' }
                ]} />
                <header className="service-page-header">
                    <p className="section-eyebrow">Anything Ventures journal</p>
                    <h1>Practical notes on business software and product building</h1>
                    <p className="service-lead">
                        Guides for teams evaluating custom software, improving workflows, or planning a SaaS product. We focus on decisions, trade-offs, and implementation details rather than guaranteed outcomes.
                    </p>
                </header>
                {categories.length > 0 && (
                    <nav className="blog-categories" aria-label="Blog categories">
                        {categories.map((category) => (
                            <Link key={category} href={`/blog/category/${encodeURIComponent(category.toLowerCase().replace(/\s+/g, '-'))}`}>
                                {category}
                            </Link>
                        ))}
                    </nav>
                )}
                {posts.length ? (
                    <section className="service-overview-grid" aria-label="Published blog posts">
                        {posts.map((post) => (
                            <article key={post.slug} className="service-overview-card">
                                <p className="section-eyebrow">{post.category || 'Guide'}</p>
                                <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
                                <p>{post.excerpt}</p>
                                <p className="blog-card-meta">
                                    <time dateTime={post.publishedAt || post.createdAt}>
                                        {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('en-IN') : ''}
                                    </time>
                                    <span>{post.readTime || 5} min read</span>
                                </p>
                            </article>
                        ))}
                    </section>
                ) : (
                    <p>No published articles are available yet.</p>
                )}
                <nav className="pagination" aria-label="Blog pages">
                    {page > 1 && <Link href={page === 2 ? '/blog' : `/blog?page=${page - 1}`}>Previous</Link>}
                    <span>Page {page} of {totalPages}</span>
                    {page < totalPages && <Link href={`/blog?page=${page + 1}`}>Next</Link>}
                </nav>
            </div>
        </main>
    );
}

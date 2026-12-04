import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '../../../../src/components/Breadcrumbs';
import { createMetadata } from '../../../../src/lib/seo';
import { getBlogPage } from '../../../../src/lib/server-api';

export const dynamic = 'force-dynamic';
const PAGE_SIZE = 12;

function labelFromSlug(slug) {
    return slug.split('-').filter(Boolean).map((part) =>
        part.charAt(0).toUpperCase() + part.slice(1)
    ).join(' ');
}

export async function generateMetadata({ params, searchParams }) {
    const { slug } = await params;
    const { page: rawPage } = (await searchParams) || {};
    const page = Math.max(1, Number(rawPage) || 1);
    const category = labelFromSlug(slug).slice(0, 20);
    const titleSuffix = page === 1 ? 'Articles' : `Pg ${page} Articles`;
    const titlePrefix = category.length < 12 ? 'Business Software' : 'Software';
    const titleCategory = category.slice(
        0,
        60 - titlePrefix.length - 2 - titleSuffix.length - ' | Anything Ventures'.length
    );
    const descriptionCategory = category.length < 10 ? `${category} software` : category;
    return createMetadata({
        title: `${titlePrefix} ${titleCategory} ${titleSuffix} | Anything Ventures`,
        description: `${descriptionCategory.toLowerCase()} guides from Anything Ventures: practical advice on business software, workflows, product planning, and delivery for Indian teams.${page > 1 ? ` (page ${page})` : ''}`,
        path: page === 1
            ? `/blog/category/${slug}`
            : `/blog/category/${slug}?page=${page}`
    });
}

export default async function BlogCategoryPage({ params, searchParams }) {
    const { slug } = await params;
    const { page: rawPage } = (await searchParams) || {};
    const page = Math.max(1, Number(rawPage) || 1);
    const category = labelFromSlug(slug);
    const data = await getBlogPage(page, PAGE_SIZE, slug);
    if (!data.total && page > 1) notFound();

    const totalPages = Math.max(1, Math.ceil(data.total / PAGE_SIZE));

    return (
        <main className="service-page section-padding">
            <div className="container">
                <Breadcrumbs items={[
                    { label: 'Home', href: '/' },
                    { label: 'Blog', href: '/blog' },
                    { label: category, href: `/blog/category/${slug}` }
                ]} />
                <header className="service-page-header">
                    <p className="section-eyebrow">Blog category</p>
                    <h1>{category} articles</h1>
                    <p className="service-lead">Guides and perspectives filed under {category.toLowerCase()}.</p>
                </header>
                {data.items.length ? (
                    <section className="service-overview-grid">
                        {data.items.map((post) => (
                            <article key={post.slug} className="service-overview-card">
                                <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
                                <p>{post.excerpt}</p>
                            </article>
                        ))}
                    </section>
                ) : (
                    <p>No published posts are in this category yet.</p>
                )}
                <nav className="pagination" aria-label="Category pages">
                    {page > 1 && (
                        <Link href={page === 2 ? `/blog/category/${slug}` : `/blog/category/${slug}?page=${page - 1}`}>
                            Previous
                        </Link>
                    )}
                    <span>Page {page} of {totalPages}</span>
                    {page < totalPages && <Link href={`/blog/category/${slug}?page=${page + 1}`}>Next</Link>}
                </nav>
            </div>
        </main>
    );
}

import { notFound } from 'next/navigation';
import Blog from '../../../src/views/Blog';
import { getPublishedBlogBySlug } from '../../../src/lib/server-api';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const blog = await getPublishedBlogBySlug(slug);

    if (!blog) {
        return {
            title: { absolute: 'Blog not found | Anything Ventures' },
            robots: { index: false }
        };
    }

    const title = blog.seoTitle || blog.title || 'Blog';
    const description =
        blog.seoDescription || blog.excerpt || 'Blog post from Anything Ventures.';
    const canonical = `/blogs/${encodeURIComponent(blog.slug)}`;

    return {
        title,
        description,
        alternates: { canonical },
        openGraph: {
            title,
            description,
            url: canonical,
            type: 'article',
            publishedTime: blog.publishedAt || blog.createdAt,
            images: blog.coverImage ? [blog.coverImage] : []
        }
    };
}

export default async function Page({ params }) {
    const { slug } = await params;
    const blog = await getPublishedBlogBySlug(slug);

    if (!blog) notFound();

    return <Blog blog={blog} />;
}

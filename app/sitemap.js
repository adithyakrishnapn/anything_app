import { getAllPublishedBlogs } from '../src/lib/server-api';

export const dynamic = 'force-dynamic';

const siteUrl = 'https://www.anythingventures.in';

export default async function sitemap() {
    const staticRoutes = [
        '',
        '/about',
        '/services',
        '/templates',
        '/book-demo',
        '/blogs'
    ].map((path) => ({
        url: `${siteUrl}${path}`,
        changeFrequency: path === '/blogs' ? 'weekly' : 'monthly',
        priority: path === '' ? 1 : 0.8
    }));

    const blogs = await getAllPublishedBlogs();

    return [
        ...staticRoutes,
        ...blogs.map((blog) => ({
            url: `${siteUrl}/blogs/${encodeURIComponent(blog.slug)}`,
            lastModified: blog.updatedAt || blog.publishedAt || blog.createdAt,
            changeFrequency: 'monthly',
            priority: 0.75
        }))
    ];
}

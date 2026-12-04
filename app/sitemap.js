import { getAllPublishedBlogs, getPublishedCaseStudies } from '../src/lib/server-api';
import { services } from '../src/data/services';

export const dynamic = 'force-dynamic';

const siteUrl = 'https://www.anythingventures.in';

export default async function sitemap() {
    const staticRoutes = [
        '',
        '/about',
        '/services',
        ...services.map((service) => `/services/${service.slug}`),
        '/contact',
        '/privacy-policy',
        '/terms',
        '/case-studies',
        '/blog'
    ].map((path) => ({
        url: path ? `${siteUrl}${path}` : siteUrl,
        changeFrequency: path === '/blog' ? 'weekly' : 'monthly',
        priority: path === '' ? 1 : 0.8
    }));

    const [blogs, caseStudies] = await Promise.all([
        getAllPublishedBlogs(),
        getPublishedCaseStudies()
    ]);
    const categories = [...new Set(blogs.map((blog) => blog.category).filter(Boolean))];
    const paginationRoutes = [];
    const listingPageCount = Math.ceil(blogs.length / 12);
    for (let page = 2; page <= listingPageCount; page += 1) {
        paginationRoutes.push({
            url: `${siteUrl}/blog?page=${page}`,
            changeFrequency: 'weekly',
            priority: 0.5
        });
    }

    for (const category of categories) {
        const categorySlug = category.toLowerCase().replace(/\s+/g, '-');
        const categoryPageCount = Math.ceil(
            blogs.filter((blog) => blog.category === category).length / 12
        );
        for (let page = 2; page <= categoryPageCount; page += 1) {
            paginationRoutes.push({
                url: `${siteUrl}/blog/category/${encodeURIComponent(categorySlug)}?page=${page}`,
                changeFrequency: 'weekly',
                priority: 0.4
            });
        }
    }

    return [
        ...staticRoutes,
        ...paginationRoutes,
        ...categories.map((category) => ({
            url: `${siteUrl}/blog/category/${encodeURIComponent(category.toLowerCase().replace(/\s+/g, '-'))}`,
            changeFrequency: 'weekly',
            priority: 0.6
        })),
        ...blogs.map((blog) => ({
            url: `${siteUrl}/blog/${encodeURIComponent(blog.slug)}`,
            lastModified: blog.updatedAt || blog.publishedAt || blog.createdAt,
            changeFrequency: 'monthly',
            priority: 0.75
        })),
        ...caseStudies.map((study) => ({
            url: `${siteUrl}/case-studies/${encodeURIComponent(study.slug)}`,
            lastModified: study.updatedAt || study.publishedAt,
            changeFrequency: 'monthly',
            priority: 0.75
        }))
    ];
}

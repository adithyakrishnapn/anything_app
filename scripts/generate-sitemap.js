import { SitemapStream, streamToPromise } from 'sitemap';
import { createWriteStream } from 'fs';

const baseLinks = [
    { url: '/', changefreq: 'weekly', priority: 1.0 },
    { url: '/about', changefreq: 'monthly', priority: 0.8 },
    { url: '/services', changefreq: 'weekly', priority: 0.9 },
    { url: '/templates', changefreq: 'weekly', priority: 0.9 },
    { url: '/book-demo', changefreq: 'monthly', priority: 0.7 },
    { url: '/blogs', changefreq: 'weekly', priority: 0.85 },
];

let blogLinks = [];

try {
    const configuredApiBaseUrl =
        process.env.SITEMAP_API_BASE_URL ||
        process.env.VITE_SITEMAP_API_BASE_URL ||
        process.env.VITE_API_BASE_URL;

    const baseCandidates = [
        configuredApiBaseUrl,
        'https://anything-server.onrender.com',
        'https://anythingapi.onrender.com'
    ].filter(Boolean);

    let response;
    let resolvedUrl = '';

    for (const base of baseCandidates) {
        const normalizedBase = base.replace(/\/$/, '');
        const endpointCandidates = [
            `${normalizedBase}/blogs?limit=1000`,
            `${normalizedBase}/api/blogs?limit=1000`
        ];

        for (const candidate of endpointCandidates) {
            const current = await fetch(candidate);
            if (current.ok) {
                response = current;
                resolvedUrl = candidate;
                break;
            }
        }

        if (response) break;
    }

    if (!response) {
        console.warn('⚠️ Could not fetch blogs from configured API hosts. Skipping blog URLs in sitemap.');
    } else {
        const data = await response.json();
        const blogs = data.items || data || [];
        blogLinks = blogs
            .filter(blog => blog.status === 'published' && blog.slug)
            .map(blog => ({
                url: `/blogs/${blog.slug}`,
                changefreq: 'monthly',
                priority: 0.75,
            }));
        console.log(`✅ Fetched ${blogLinks.length} published blogs from ${resolvedUrl}`);
    }
} catch (err) {
    console.warn(`⚠️ Could not fetch blogs for sitemap: ${err.message}`);
}

const links = [...baseLinks, ...blogLinks];

const sitemap = new SitemapStream({
  hostname: 'https://www.anythingventures.in',
});

const writeStream = createWriteStream('./dist/sitemap.xml');
sitemap.pipe(writeStream);

links.forEach(link => sitemap.write(link));
sitemap.end();

await streamToPromise(sitemap);
console.log(`✅ Sitemap generated with ${links.length} URLs`);

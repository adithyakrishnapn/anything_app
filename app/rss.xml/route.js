import { getAllPublishedBlogs } from '../../src/lib/server-api';
import { SITE_URL } from '../../src/lib/seo';

function escapeXml(value = '') {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}

export async function GET() {
    const posts = await getAllPublishedBlogs();
    const items = posts.map((post) => {
        const url = `${SITE_URL}/blog/${encodeURIComponent(post.slug)}`;
        return `<item><title>${escapeXml(post.title)}</title><link>${escapeXml(url)}</link><guid isPermaLink="true">${escapeXml(url)}</guid><description>${escapeXml(post.excerpt || '')}</description>${post.publishedAt ? `<pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>` : ''}</item>`;
    }).join('');

    const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Anything Ventures Blog</title><link>${SITE_URL}/blog</link><description>Guides on custom software, SaaS products, and business workflows.</description><language>en-IN</language>${items}</channel></rss>`;
    return new Response(xml, {
        headers: {
            'Content-Type': 'application/rss+xml; charset=utf-8',
            'Cache-Control': 'public, max-age=300, stale-while-revalidate=600'
        }
    });
}

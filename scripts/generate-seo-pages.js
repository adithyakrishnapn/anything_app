import { mkdir, readFile, writeFile } from 'fs/promises';
import path from 'path';

const DIST_DIR = path.resolve('dist');
const INDEX_FILE = path.join(DIST_DIR, 'index.html');
const SITE_URL = 'https://www.anythingventures.in';

const staticPages = [
    {
        route: '/about',
        title: 'About | anythingventures Web Development Studio',
        description:
            'Learn how anythingventures combines global talent with premium standards to build high-quality digital products for businesses.'
    },
    {
        route: '/services',
        title: 'Services | Web Design, Apps, SEO & Software | anythingventures',
        description:
            'Explore anythingventures services: website design, app development, custom software, and SEO-driven digital marketing.'
    },
    {
        route: '/templates',
        title: 'Templates | Premium Website Templates | anythingventures',
        description:
            'Browse premium, conversion-optimized website templates designed for speed, aesthetics, and growth.'
    },
    {
        route: '/book-demo',
        title: 'Book a Free Demo | anythingventures',
        description:
            'Schedule a free 30-minute consultation with anythingventures. Get a custom website strategy and demo tailored to your business.'
    },
    {
        route: '/blogs',
        title: 'Blogs | Anything Ventures',
        description:
            'Browse insights on web design, conversion strategy, and launch-ready builds from Anything Ventures.'
    }
];

function escapeHtml(value) {
    return String(value || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function applySeo(html, { title, description, canonicalPath }) {
    const safeTitle = escapeHtml(title);
    const safeDescription = escapeHtml(description);
    const canonicalHref = `${SITE_URL}${canonicalPath}`;

    let updated = html;

    if (/<title>[\s\S]*?<\/title>/i.test(updated)) {
        updated = updated.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
    }

    if (/name="description"\s+content="[\s\S]*?"/i.test(updated)) {
        updated = updated.replace(
            /name="description"\s+content="[\s\S]*?"/i,
            `name="description" content="${safeDescription}"`
        );
    }

    const canonicalTag = `<link rel="canonical" href="${canonicalHref}" />`;
    if (/<link\s+rel="canonical"[^>]*>/i.test(updated)) {
        updated = updated.replace(/<link\s+rel="canonical"[^>]*>/i, canonicalTag);
    } else {
        updated = updated.replace('</head>', `    ${canonicalTag}\n  </head>`);
    }

    return updated;
}

async function writeRoutePage(indexHtml, routeMeta) {
    const relativePath = routeMeta.route.replace(/^\//, '');
    const targetDir = path.join(DIST_DIR, relativePath);
    const targetFile = path.join(targetDir, 'index.html');
    const pageHtml = applySeo(indexHtml, {
        title: routeMeta.title,
        description: routeMeta.description,
        canonicalPath: routeMeta.route
    });

    await mkdir(targetDir, { recursive: true });
    await writeFile(targetFile, pageHtml, 'utf8');
}

async function fetchBlogs() {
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
    for (const base of baseCandidates) {
        const normalizedBase = base.replace(/\/$/, '');
        const candidates = [
            `${normalizedBase}/blogs?limit=1000`,
            `${normalizedBase}/api/blogs?limit=1000`
        ];

        for (const candidate of candidates) {
            const current = await fetch(candidate);
            if (current.ok) {
                response = current;
                break;
            }
        }

        if (response) {
            break;
        }
    }

    if (!response) {
        throw new Error('Blog fetch failed for configured API hosts and fallback hosts');
    }

    const data = await response.json();
    const blogs = data.items || data || [];
    return blogs.filter((blog) => blog.status === 'published' && blog.slug);
}

async function main() {
    const indexHtml = await readFile(INDEX_FILE, 'utf8');

    for (const page of staticPages) {
        await writeRoutePage(indexHtml, page);
    }

    try {
        const blogs = await fetchBlogs();
        for (const blog of blogs) {
            const blogTitle = blog.seoTitle || blog.title || 'Blog';
            const blogDescription =
                blog.seoDescription || blog.excerpt || 'Blog post from Anything Ventures.';

            await writeRoutePage(indexHtml, {
                route: `/blogs/${blog.slug}`,
                title: `${blogTitle} | Anything Ventures`,
                description: blogDescription
            });
        }
        console.log(`✅ Generated SEO HTML for ${blogs.length} blog pages`);
    } catch (err) {
        console.warn(`⚠️ Could not generate blog SEO pages: ${err.message}`);
    }
}

await main();

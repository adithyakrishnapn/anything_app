const baseUrl = new URL(process.env.SEO_BASE_URL || 'http://localhost:3000');
const sitemapUrl = new URL('/sitemap.xml', baseUrl);
const failures = [];

function assert(condition, message) {
    if (!condition) failures.push(message);
}

function decodeXml(value) {
    return value
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&apos;/g, "'");
}

function getMeta(html, name) {
    const tag = html.match(new RegExp(`<meta\\b(?=[^>]*\\bname=["']${name}["'])[^>]*>`, 'i'))?.[0] || '';
    return tag.match(/\bcontent=["']([^"']*)["']/i)?.[1]?.trim() || '';
}

function getCanonical(html) {
    const tag = html.match(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i)?.[0] || '';
    return tag.match(/\bhref=["']([^"']+)["']/i)?.[1] || '';
}

function plainText(value) {
    return value.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').trim();
}

async function fetchPage(url) {
    const response = await fetch(url);
    const html = await response.text();
    return { response, html };
}

const sitemapResponse = await fetch(sitemapUrl);
assert(sitemapResponse.status === 200, `Sitemap returned ${sitemapResponse.status}`);
const sitemapXml = await sitemapResponse.text();
assert(sitemapXml.includes('<urlset'), 'Sitemap response is not a URL set');
const sitemapUrls = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)]
    .map((match) => decodeXml(match[1].trim()));
assert(sitemapUrls.length > 0, 'Sitemap contains no URLs');

const seenTitles = new Map();
const seenDescriptions = new Map();
let checkedPages = 0;

for (let start = 0; start < sitemapUrls.length; start += 5) {
    const batch = sitemapUrls.slice(start, start + 5);
    const results = await Promise.all(batch.map(async (url) => {
        try {
            const canonicalUrl = new URL(url);
            const requestUrl = new URL(`${canonicalUrl.pathname}${canonicalUrl.search}`, baseUrl);
            return { url, ...(await fetchPage(requestUrl)) };
        } catch (error) {
            return { url, error };
        }
    }));

    for (const result of results) {
        if (result.error) {
            failures.push(`${result.url}: request failed (${result.error.message})`);
            continue;
        }
        checkedPages += 1;
        const { url, response, html } = result;
        assert(response.status === 200, `${url}: expected 200, received ${response.status}`);

        const title = plainText(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '');
        const description = getMeta(html, 'description');
        const canonical = getCanonical(html);
        const h1Count = [...html.matchAll(/<h1\b/gi)].length;
        assert(title.length >= 50 && title.length <= 60, `${url}: title length ${title.length} is outside 50–60`);
        assert(description.length >= 140 && description.length <= 160, `${url}: description length ${description.length} is outside 140–160`);
        assert(h1Count === 1, `${url}: expected one H1, found ${h1Count}`);
        assert(Boolean(canonical), `${url}: missing canonical`);

        if (canonical) {
            const canonicalUrl = new URL(canonical);
            const expectedUrl = new URL(url);
            assert(canonicalUrl.protocol === 'https:', `${url}: canonical is not an absolute HTTPS URL`);
            if (canonicalUrl.hostname === 'www.anythingventures.in') {
                assert(canonicalUrl.pathname === expectedUrl.pathname, `${url}: canonical path differs`);
                assert(canonicalUrl.search === expectedUrl.search, `${url}: canonical query differs`);
            } else {
                assert(/^\/(?:blog|case-studies)\/[^/]+$/.test(expectedUrl.pathname), `${url}: external canonical override is not valid for this route`);
            }
        }

        if (title) {
            assert(!seenTitles.has(title), `${url}: title duplicates ${seenTitles.get(title)}`);
            seenTitles.set(title, url);
        }
        if (description) {
            assert(!seenDescriptions.has(description), `${url}: description duplicates ${seenDescriptions.get(description)}`);
            seenDescriptions.set(description, url);
        }

        const jsonLdScripts = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
        assert(jsonLdScripts.length > 0, `${url}: missing JSON-LD`);
        for (const [, json] of jsonLdScripts) {
            try {
                JSON.parse(json);
            } catch {
                failures.push(`${url}: invalid JSON-LD`);
            }
        }

        for (const image of html.matchAll(/<img\b[^>]*>/gi)) {
            assert(/\balt=["'][^"']*["']/i.test(image[0]), `${url}: image is missing an alt attribute`);
        }
    }
}

const sitemapPaths = new Set(sitemapUrls.map((url) => {
    const parsed = new URL(url);
    return `${parsed.pathname}${parsed.search}`;
}));
const robotsResponse = await fetch(new URL('/robots.txt', baseUrl));
const robotsText = await robotsResponse.text();
assert(robotsResponse.status === 200, `robots.txt returned ${robotsResponse.status}`);
assert(robotsText.includes('https://www.anythingventures.in/sitemap.xml'), 'robots.txt does not reference the sitemap');
assert(robotsText.includes('/admin') && robotsText.includes('/api'), 'robots.txt does not disallow admin and API routes');

for (const path of ['/admin', '/admin/content', '/adminlogin', '/thank-you']) {
    const url = new URL(path, baseUrl).href;
    const { response, html } = await fetchPage(url);
    assert(response.status === 200, `${url}: expected 200, received ${response.status}`);
    assert(/noindex/i.test(getMeta(html, 'robots')), `${url}: missing noindex robots meta`);
    assert(!sitemapPaths.has(path), `${url}: private/non-indexable URL is in the sitemap`);
}

console.log(`Checked ${checkedPages} sitemap URLs and private-route directives.`);
if (failures.length) {
    console.error(`SEO verification failed (${failures.length} issue(s)):`);
    for (const failure of failures) console.error(`- ${failure}`);
    process.exitCode = 1;
} else {
    console.log('SEO verification passed.');
}

export const SITE_URL = 'https://www.anythingventures.in';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/opengraph-image`;

export function canonicalPath(path) {
    const [pathname, query = ''] = (path || '/').split('?', 2);
    const normalizedPath = !pathname || pathname === '/'
        ? '/'
        : `/${pathname.split('/').filter(Boolean).join('/')}`;
    const page = new URLSearchParams(query).get('page');
    return page && Number(page) > 1
        ? `${normalizedPath}?page=${encodeURIComponent(String(Number(page)))}`
        : normalizedPath;
}

export function createMetadata({
    title,
    description,
    path = '/',
    image = DEFAULT_OG_IMAGE,
    noindex = false
}) {
    const canonical = canonicalPath(path);
    const canonicalUrl = `${SITE_URL}${canonical === '/' ? '' : canonical}`;

    return {
        title: { absolute: title },
        description,
        alternates: {
            canonical: canonicalUrl,
            languages: {
                'en-IN': canonicalUrl
            }
        },
        robots: noindex
            ? { index: false, follow: false }
            : { index: true, follow: true },
        openGraph: {
            title,
            description,
            url: canonicalUrl,
            siteName: 'Anything Ventures',
            locale: 'en_IN',
            type: 'website',
            images: [{ url: image, width: 1200, height: 630, alt: title }]
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [{ url: image, alt: title }]
        }
    };
}

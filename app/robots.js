import { SITE_URL } from '../src/lib/seo';

export default function robots() {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/admin', '/adminlogin', '/addblog', '/api']
        },
        sitemap: `${SITE_URL}/sitemap.xml`
    };
}

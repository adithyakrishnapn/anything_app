const siteUrl = 'https://www.anythingventures.in';

export default function robots() {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/admin', '/admin/', '/adminlogin', '/addblog', '/addblog/']
        },
        sitemap: `${siteUrl}/sitemap.xml`
    };
}

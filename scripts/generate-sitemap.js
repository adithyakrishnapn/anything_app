import { SitemapStream, streamToPromise } from 'sitemap';
import { createWriteStream } from 'fs';

const links = [
    { url: '/', changefreq: 'weekly', priority: 1.0 },
    { url: '/about', changefreq: 'monthly', priority: 0.8 },
    { url: '/services', changefreq: 'weekly', priority: 0.9 },
    { url: '/templates', changefreq: 'weekly', priority: 0.9 },
    { url: '/book-demo', changefreq: 'monthly', priority: 0.7 },
];

const sitemap = new SitemapStream({
  hostname: 'https://www.anythingventures.in',
});

const writeStream = createWriteStream('./dist/sitemap.xml');
sitemap.pipe(writeStream);

links.forEach(link => sitemap.write(link));
sitemap.end();

await streamToPromise(sitemap);
console.log('✅ Sitemap generated');

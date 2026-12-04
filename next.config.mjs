import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig = {
    turbopack: {
        root: projectRoot
    },
    env: {
        NEXT_PUBLIC_API_BASE_URL:
            process.env.NEXT_PUBLIC_API_BASE_URL || process.env.VITE_API_BASE_URL || '',
        NEXT_PUBLIC_GA_MEASUREMENT_ID: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '',
        NEXT_PUBLIC_GSC_VERIFICATION: process.env.NEXT_PUBLIC_GSC_VERIFICATION || ''
    },
    async redirects() {
        return [
            {
                source: '/:path*',
                has: [{ type: 'host', value: 'anythingventures.in' }],
                destination: 'https://www.anythingventures.in/:path*',
                statusCode: 301
            },
            {
                source: '/:path*',
                has: [
                    { type: 'host', value: 'www.anythingventures.in' },
                    { type: 'header', key: 'x-forwarded-proto', value: 'http' }
                ],
                destination: 'https://www.anythingventures.in/:path*',
                statusCode: 301
            },
            {
                source: '/blogs/:path*',
                destination: '/blog/:path*',
                statusCode: 301
            },
            {
                source: '/addblog/:path*',
                destination: '/admin/content?tab=blogs',
                statusCode: 301
            },
            {
                source: '/book-demo',
                destination: '/contact',
                statusCode: 301
            }
        ];
    }
};

export default nextConfig;

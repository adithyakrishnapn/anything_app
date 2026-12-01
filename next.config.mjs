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
        NEXT_PUBLIC_EMAILJS_PUBLIC_KEY:
            process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || process.env.VITE_EMAILJS_PUBLIC_KEY || '',
        NEXT_PUBLIC_EMAILJS_SERVICE_ID:
            process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || process.env.VITE_EMAILJS_SERVICE_ID || '',
        NEXT_PUBLIC_EMAILJS_TEMPLATE_ID:
            process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || process.env.VITE_EMAILJS_TEMPLATE_ID || ''
    }
};

export default nextConfig;

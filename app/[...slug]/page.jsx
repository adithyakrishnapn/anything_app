import { notFound, permanentRedirect } from 'next/navigation';
import { createMetadata } from '../../src/lib/seo';
import { getRedirectForPath } from '../../src/lib/server-api';

export const dynamic = 'force-dynamic';

export const metadata = createMetadata({
    title: 'Page Not Found | Anything Ventures',
    description: 'This page could not be found. Browse software services, case studies, or contact Anything Ventures.',
    path: '/404',
    noindex: true
});

export default async function RedirectOrNotFoundPage({ params }) {
    const { slug } = await params;
    const path = `/${slug.map(encodeURIComponent).join('/')}`;
    let destination;
    try {
        destination = await getRedirectForPath(path);
    } catch (error) {
        console.error(`Unable to resolve redirect for ${path}:`, error);
    }
    if (destination) permanentRedirect(destination);
    notFound();
}

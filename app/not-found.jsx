import NotFound from '../src/views/NotFound';
import { createMetadata } from '../src/lib/seo';

export const metadata = createMetadata({
    title: 'Page Not Found | Anything Ventures',
    description: 'This page could not be found. Browse software services, case studies, or contact Anything Ventures.',
    path: '/404',
    noindex: true
});

export default function NotFoundPage() {
    return <NotFound />;
}

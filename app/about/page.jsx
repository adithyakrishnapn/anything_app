import About from '../../src/views/About';
import { createMetadata } from '../../src/lib/seo';
import { getPublishedClients } from '../../src/lib/server-api';

export const dynamic = 'force-dynamic';

export const metadata = createMetadata({
    title: 'About Anything Ventures | Software Development Team in India',
    description:
        'Learn about Anything Ventures, a software development company in India building practical business systems, web applications, SaaS products, and websites.',
    path: '/about'
});

export default async function Page() {
    const clients = await getPublishedClients();
    return <About clients={clients} />;
}

import Home from '../src/views/Home';
import { createMetadata } from '../src/lib/seo';
import {
    getBlogPage,
    getPublishedCaseStudies,
    getPublishedClients
} from '../src/lib/server-api';

export const dynamic = 'force-dynamic';

export const metadata = createMetadata({
    title: 'Business Software & SaaS Development | Anything Ventures',
    description:
        'Anything Ventures builds custom software for Indian businesses and SaaS products for founders. Plan your CRM, workflow, inventory system, or MVP with our team.',
    path: '/'
});

export default async function Page() {
    let posts = [];
    let postsError = '';
    let clients = [];
    let caseStudies = [];

    try {
        const page = await getBlogPage(1, 3);
        posts = page.items.slice(0, 3);
    } catch (error) {
        postsError = error instanceof Error ? error.message : 'Unable to load recent posts.';
        console.error('Unable to load homepage posts:', postsError);
    }

    try {
        [clients, caseStudies] = await Promise.all([
            getPublishedClients(),
            getPublishedCaseStudies()
        ]);
    } catch (error) {
        console.error('Unable to load homepage content:', error);
    }

    return <Home posts={posts} postsError={postsError} clients={clients} caseStudies={caseStudies} />;
}

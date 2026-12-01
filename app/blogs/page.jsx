import Blogs from '../../src/views/Blogs';
import { getBlogPage } from '../../src/lib/server-api';

export const dynamic = 'force-dynamic';

export const metadata = {
    title: { absolute: 'Blogs | Anything Ventures' },
    description:
        'Browse insights on web design, conversion strategy, and launch-ready builds from Anything Ventures.',
    alternates: { canonical: '/blogs' },
    openGraph: {
        title: 'Blogs | Anything Ventures',
        description:
            'Browse insights on web design, conversion strategy, and launch-ready builds from Anything Ventures.',
        url: '/blogs'
    }
};

export default async function Page() {
    let blogPage;
    let initialError = '';

    try {
        blogPage = await getBlogPage(1, 50);
    } catch (error) {
        initialError =
            error instanceof Error ? error.message : 'Unable to load blog posts.';
    }

    if (!blogPage) {
        return (
            <Blogs
                initialPosts={[]}
                initialTotal={0}
                initialLimit={50}
                initialError={initialError}
            />
        );
    }

    return (
        <Blogs
            initialPosts={blogPage.items}
            initialTotal={blogPage.total}
            initialLimit={blogPage.limit}
        />
    );
}

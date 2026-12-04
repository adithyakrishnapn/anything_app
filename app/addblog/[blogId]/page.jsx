import AddBlog from '../../../src/views/AddBlog';
import { createMetadata } from '../../../src/lib/seo';

export const metadata = createMetadata({
    title: 'Edit Blog Post | Anything Ventures',
    description: 'Private blog editor.',
    path: '/addblog',
    noindex: true
});

export default function Page() {
    return <AddBlog />;
}

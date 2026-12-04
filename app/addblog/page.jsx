import AddBlog from '../../src/views/AddBlog';
import { createMetadata } from '../../src/lib/seo';

export const metadata = createMetadata({
    title: 'Blog Editor | Anything Ventures',
    description: 'Private blog editor.',
    path: '/addblog',
    noindex: true
});

export default function Page() {
    return <AddBlog />;
}

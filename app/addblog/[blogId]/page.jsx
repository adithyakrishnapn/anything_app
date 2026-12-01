import AddBlog from '../../../src/views/AddBlog';

export const metadata = {
    title: { absolute: 'Blog Editor | Anything Ventures' },
    robots: { index: false, follow: false }
};

export default function Page() {
    return <AddBlog />;
}

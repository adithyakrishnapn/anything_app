import AdminLogin from '../../src/views/AdminLogin';
import { createMetadata } from '../../src/lib/seo';

export const metadata = createMetadata({
    title: 'Admin Login | Anything Ventures',
    description: 'Private administrator login.',
    path: '/adminlogin',
    noindex: true
});

export default async function Page({ searchParams }) {
    const { from } = (await searchParams) || {};
    return <AdminLogin returnTo={from} />;
}

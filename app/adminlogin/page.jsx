import AdminLogin from '../../src/views/AdminLogin';

export const metadata = {
    title: { absolute: 'Admin Login | Anything Ventures' },
    robots: { index: false, follow: false }
};

export default async function Page({ searchParams }) {
    const { from } = (await searchParams) || {};
    return <AdminLogin returnTo={from} />;
}

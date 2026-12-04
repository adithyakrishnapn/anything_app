import AdminDashboard from '../../src/views/AdminDashboard';
import ProtectedRoute from '../../src/components/ProtectedRoute';
import { createMetadata } from '../../src/lib/seo';

export const metadata = createMetadata({
    title: 'Content Admin | Anything Ventures',
    description: 'Private content administration.',
    path: '/admin',
    noindex: true
});

export default function Page() {
    return (
        <ProtectedRoute>
            <AdminDashboard />
        </ProtectedRoute>
    );
}

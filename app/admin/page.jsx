import AdminDashboard from '../../src/views/AdminDashboard';
import ProtectedRoute from '../../src/components/ProtectedRoute';

export const metadata = {
    title: { absolute: 'Admin Dashboard | Anything Ventures' },
    robots: { index: false, follow: false }
};

export default function Page() {
    return (
        <ProtectedRoute>
            <AdminDashboard />
        </ProtectedRoute>
    );
}

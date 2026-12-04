import AdminContent from '../../../src/views/AdminContent';
import ProtectedRoute from '../../../src/components/ProtectedRoute';
import { createMetadata } from '../../../src/lib/seo';

export const metadata = createMetadata({
    title: 'Content Manager | Anything Ventures',
    description: 'Private content management workspace.',
    path: '/admin/content',
    noindex: true
});

export default function AdminContentPage() {
    return (
        <ProtectedRoute>
            <AdminContent />
        </ProtectedRoute>
    );
}

'use client';

import React, { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { apiGet } from '../lib/api';

function ProtectedRoute({ children }) {
    const router = useRouter();
    const pathname = usePathname();
    const [authorized, setAuthorized] = useState(false);

    useEffect(() => {
        let cancelled = false;

        const checkAuthorization = async () => {
            try {
                const data = await apiGet('/auth/me');
                if (!['admin', 'editor'].includes(data?.user?.role)) {
                    throw new Error('Admin access required.');
                }
                if (data.user.role === 'editor' && pathname === '/admin') {
                    router.replace('/admin/content');
                    return;
                }
                if (!cancelled) setAuthorized(true);
            } catch {
                router.replace(`/adminlogin?from=${encodeURIComponent(pathname)}`);
            }
        };

        checkAuthorization();
        return () => {
            cancelled = true;
        };
    }, [pathname, router]);

    return authorized ? children : <div className="container section-padding">Verifying access...</div>;
}

export default ProtectedRoute;

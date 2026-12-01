'use client';

import React, { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { clearAccessToken, getAccessToken } from '../lib/auth';
import { apiGet } from '../lib/api';

function ProtectedRoute({ children }) {
    const router = useRouter();
    const pathname = usePathname();
    const [authorized, setAuthorized] = useState(false);

    useEffect(() => {
        let cancelled = false;

        const checkAuthorization = async () => {
            if (!getAccessToken()) {
                router.replace(`/adminlogin?from=${encodeURIComponent(pathname)}`);
                return;
            }

            try {
                await apiGet('/auth/me');
                if (!cancelled) setAuthorized(true);
            } catch {
                clearAccessToken();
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

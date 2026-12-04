'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { apiPost } from '../lib/api';

function RouteAnalytics() {
    const pathname = usePathname();
    const lastTracked = useRef('');

    useEffect(() => {
        const currentPath = pathname || '/';

        if (
            currentPath === '/adminlogin' ||
            currentPath.startsWith('/admin') ||
            currentPath.startsWith('/addblog')
        ) {
            return;
        }

        const kind = currentPath.startsWith('/blog/') ? 'blog' : 'page';
        const key = `${kind}:${currentPath}`;

        if (lastTracked.current === key || window.sessionStorage.getItem(key)) {
            return;
        }

        lastTracked.current = key;
        window.sessionStorage.setItem(key, '1');
        apiPost('/analytics/pageview', { path: currentPath, kind }).catch((error) => {
            console.warn('Page view could not be recorded.', error);
        });
    }, [pathname]);

    return null;
}

export default RouteAnalytics;
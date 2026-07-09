import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { apiPost } from '../lib/api';

function RouteAnalytics() {
    const location = useLocation();
    const lastTracked = useRef('');

    useEffect(() => {
        const pathname = location.pathname || '/';

        if (
            pathname === '/adminlogin' ||
            pathname.startsWith('/admin') ||
            pathname.startsWith('/addblog')
        ) {
            return;
        }

        const kind = pathname.startsWith('/blogs/') ? 'blog' : 'page';
        const key = `${kind}:${pathname}`;

        if (lastTracked.current === key || sessionStorage.getItem(key)) {
            return;
        }

        lastTracked.current = key;
        sessionStorage.setItem(key, '1');
        apiPost('/analytics/pageview', { path: pathname, kind }).catch(() => {});
    }, [location.pathname]);

    return null;
}

export default RouteAnalytics;
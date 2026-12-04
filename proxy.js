import { NextResponse } from 'next/server';

const API_BASE_URL = process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL;

export async function proxy(request) {
    if (!API_BASE_URL) {
        throw new Error('Set NEXT_PUBLIC_API_BASE_URL to resolve stored content redirects.');
    }

    const resolveUrl = new URL('/redirects/resolve', API_BASE_URL);
    resolveUrl.searchParams.set('path', request.nextUrl.pathname);
    const response = await fetch(resolveUrl, { cache: 'no-store' });

    if (response.status === 404) return NextResponse.next();
    if (!response.ok) {
        throw new Error(`Redirect lookup failed with status ${response.status}.`);
    }

    const redirect = await response.json();
    if (
        typeof redirect.destination !== 'string' ||
        !redirect.destination.startsWith('/') ||
        redirect.destination.startsWith('//')
    ) {
        throw new Error('Redirect lookup returned an invalid local destination.');
    }

    const destination = new URL(redirect.destination, request.url);
    if (destination.origin !== request.nextUrl.origin) {
        throw new Error('Redirect lookup returned a destination outside the current site.');
    }

    const statusCode = redirect.statusCode === 302 ? 302 : 301;
    return NextResponse.redirect(destination, statusCode);
}

export const config = {
    matcher: ['/blog/:slug', '/case-studies/:slug']
};

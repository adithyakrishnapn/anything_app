const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

const buildUrl = (path) => {
    if (!API_BASE_URL) {
        throw new Error('Set NEXT_PUBLIC_API_BASE_URL to the Anything server URL.');
    }
    if (!path) return API_BASE_URL;
    return path.startsWith('/') ? `${API_BASE_URL}${path}` : `${API_BASE_URL}/${path}`;
};

const refreshAccessToken = async () => {
    try {
        const response = await fetch(buildUrl('/auth/refresh'), {
            method: 'POST',
            credentials: 'include',
            headers: { 'X-Requested-With': 'AnythingVentures' }
        });
        return response.ok;
    } catch (error) {
        console.warn('Session refresh request failed.', error);
        return false;
    }
};

const parseResponse = async (response) => {
    const isJson = response.headers.get('content-type')?.includes('application/json');
    if (!response.ok) {
        const errorPayload = isJson ? await response.json() : null;
        const message = errorPayload?.message || 'Request failed.';
        throw new Error(message);
    }
    return isJson ? response.json() : null;
};

export const apiFetch = async (path, options = {}) => {
    const headers = new Headers(options.headers || {});
    const method = (options.method || 'GET').toUpperCase();

    if (
        !headers.has('Content-Type') &&
        !(typeof FormData !== 'undefined' && options.body instanceof FormData)
    ) {
        headers.set('Content-Type', 'application/json');
    }

    if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
        headers.set('X-Requested-With', 'AnythingVentures');
    }

    const config = {
        ...options,
        headers,
        credentials: 'include'
    };

    let response = await fetch(buildUrl(path), config);

    if (response.status === 401 && path !== '/auth/login' && path !== '/auth/refresh') {
        const refreshed = await refreshAccessToken();
        if (refreshed) {
            response = await fetch(buildUrl(path), { ...config, headers });
        }
    }

    return parseResponse(response);
};

export const apiGet = (path) => apiFetch(path);

export const apiPost = (path, body) =>
    apiFetch(path, {
        method: 'POST',
        body: JSON.stringify(body)
    });

export const apiPut = (path, body) =>
    apiFetch(path, {
        method: 'PUT',
        body: JSON.stringify(body)
    });

export const apiDelete = (path) =>
    apiFetch(path, {
        method: 'DELETE'
    });

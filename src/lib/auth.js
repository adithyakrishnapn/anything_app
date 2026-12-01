const ACCESS_TOKEN_KEY = 'anythingventures.accessToken';

export const getAccessToken = () => {
    return typeof window === 'undefined' ? null : window.localStorage.getItem(ACCESS_TOKEN_KEY);
};

export const setAccessToken = (token) => {
    window.localStorage.setItem(ACCESS_TOKEN_KEY, token);
};

export const clearAccessToken = () => {
    window.localStorage.removeItem(ACCESS_TOKEN_KEY);
};

export const isAuthed = () => {
    return Boolean(getAccessToken());
};

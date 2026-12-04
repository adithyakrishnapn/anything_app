import { getPublicSettings } from './server-api';

export async function loadPublicSettings() {
    try {
        return await getPublicSettings();
    } catch (error) {
        console.error('Unable to load public site settings:', error);
        return {};
    }
}

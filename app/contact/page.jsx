import Contact from '../../src/views/Contact';
import { createMetadata } from '../../src/lib/seo';
import { loadPublicSettings } from '../../src/lib/public-settings';

export const metadata = createMetadata({
    title: 'Contact Anything Ventures | Discuss a Software Project',
    description:
        'Tell Anything Ventures about your business workflow, software requirement, or SaaS idea. Share the problem and constraints to start a practical discussion.',
    path: '/contact'
});

export default async function Page() {
    const settings = await loadPublicSettings();
    return <Contact contactEmail={settings.contactEmail} />;
}

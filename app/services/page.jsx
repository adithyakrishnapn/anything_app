import Services from '../../src/views/Services';

export const metadata = {
    title: { absolute: 'Services | Web Design, Apps, SEO & Software | anythingventures' },
    description:
        'Explore anythingventures services: website design, app development, custom software, and SEO-driven digital marketing.',
    alternates: { canonical: '/services' },
    openGraph: {
        title: 'Services | anythingventures',
        description:
            'Websites, apps, custom software, and SEO marketing tailored to your business goals.',
        url: '/services'
    }
};

export default function Page() {
    return <Services />;
}

import About from '../../src/views/About';

export const metadata = {
    title: { absolute: 'About | anythingventures Web Development Studio' },
    description:
        'Learn how anythingventures combines global talent with premium standards to build high-quality digital products for businesses.',
    alternates: { canonical: '/about' },
    openGraph: {
        title: 'About anythingventures',
        description:
            'Global talent. Premium standards. Learn how we help businesses grow with world-class development.',
        url: '/about'
    }
};

export default function Page() {
    return <About />;
}

import Templates from '../../src/views/Templates';

export const metadata = {
    title: { absolute: 'Templates | Premium Website Templates | anythingventures' },
    description:
        'Browse premium, conversion-optimized website templates designed for speed, aesthetics, and growth.',
    alternates: { canonical: '/templates' },
    openGraph: {
        title: 'Premium Templates | anythingventures',
        description:
            'Conversion-focused templates built for speed, aesthetics, and brand customization.',
        url: '/templates'
    }
};

export default function Page() {
    return <Templates />;
}

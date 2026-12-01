import BookDemo from '../../src/views/BookDemo';

export const metadata = {
    title: { absolute: 'Book a Free Demo | anythingventures' },
    description:
        'Schedule a free 30-minute consultation with anythingventures. Get a custom website strategy and demo tailored to your business.',
    alternates: { canonical: '/book-demo' },
    openGraph: {
        title: 'Book a Free Demo | anythingventures',
        description:
            'Schedule a free consultation and receive a tailored website strategy for your business.',
        url: '/book-demo'
    }
};

export default function Page() {
    return <BookDemo />;
}

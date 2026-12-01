import Home from '../src/views/Home';

export const metadata = {
    title: {
        absolute: 'anythingventures | Web Development Studio for High-Performing Websites'
    },
    description:
        'anythingventures builds fast, conversion-focused websites, apps, and digital experiences for ambitious businesses worldwide.',
    alternates: { canonical: '/' },
    keywords: [
        'web development studio',
        'website design',
        'UI UX',
        'custom websites',
        'SEO services',
        'high-performance websites'
    ],
    openGraph: {
        title: 'anythingventures | Web Development Studio',
        description: 'High-performing websites, apps, and marketing that drive growth.',
        url: '/',
        type: 'website'
    }
};

export default function Page() {
    return <Home />;
}

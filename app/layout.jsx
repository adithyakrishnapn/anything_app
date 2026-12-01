import '../src/index.css';
import Footer from '../src/components/Footer';
import Navbar from '../src/components/Navbar';
import RouteAnalytics from '../src/components/RouteAnalytics';

const siteUrl = 'https://www.anythingventures.in';

export const metadata = {
    metadataBase: new URL(siteUrl),
    icons: { icon: '/logo.ico' },
    title: {
        default: 'anythingventures | Web Development Studio',
        template: '%s | Anything Ventures'
    },
    description:
        'anythingventures builds high-performance websites, apps, and SEO-driven digital experiences for ambitious businesses.',
    openGraph: {
        siteName: 'anythingventures',
        type: 'website'
    },
    twitter: {
        card: 'summary_large_image'
    }
};

export const viewport = {
    width: 'device-width',
    initialScale: 1
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin="anonymous"
                />
            </head>
            <body>
                <Navbar />
                {children}
                <Footer />
                <RouteAnalytics />
            </body>
        </html>
    );
}

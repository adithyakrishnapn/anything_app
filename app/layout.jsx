import '../src/index.css';
import '../src/seo.css';
import Footer from '../src/components/Footer';
import GoogleAnalytics from '../src/components/GoogleAnalytics';
import JsonLd from '../src/components/JsonLd';
import Navbar from '../src/components/Navbar';
import RouteAnalytics from '../src/components/RouteAnalytics';
import { loadPublicSettings } from '../src/lib/public-settings';
import { SITE_URL } from '../src/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
    const settings = await loadPublicSettings();
    return {
        metadataBase: new URL(SITE_URL),
        icons: { icon: '/logo.ico' },
        title: {
            default: settings.defaultTitle || 'Business Software & SaaS Development | Anything Ventures',
            template: '%s | Anything Ventures'
        },
        description: settings.defaultDescription ||
            'Anything Ventures builds custom business software, SaaS products, and MVPs for Indian businesses and startup founders.',
        openGraph: {
            siteName: 'Anything Ventures',
            type: 'website',
            locale: 'en_IN'
        },
        verification: settings.gscVerification
            ? { google: settings.gscVerification }
            : process.env.NEXT_PUBLIC_GSC_VERIFICATION
                ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
                : undefined
    };
}

export const viewport = {
    width: 'device-width',
    initialScale: 1
};

export default async function RootLayout({ children }) {
    const settings = await loadPublicSettings();
    const organizationData = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Anything Ventures',
        url: SITE_URL,
        email: settings.contactEmail || 'anythingventures.info@gmail.com',
        logo: `${SITE_URL}/logo.ico`,
        description:
            'Custom software, SaaS, MVP, web application, and website development for businesses and founders.'
    };
    const websiteData = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Anything Ventures',
        url: SITE_URL,
        inLanguage: 'en-IN'
    };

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
                <JsonLd data={organizationData} />
                <JsonLd data={websiteData} />
                <Navbar />
                {children}
                <Footer
                    contactEmail={settings.contactEmail}
                    contactPhone={settings.contactPhone}
                    socialLinks={settings.socialLinks}
                />
                <RouteAnalytics />
                <GoogleAnalytics configuredId={settings.gaMeasurementId} />
            </body>
        </html>
    );
}

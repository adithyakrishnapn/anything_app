import Script from 'next/script';

export default function GoogleAnalytics({ configuredId }) {
    const measurementId = configuredId || process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
    if (!/^G-[A-Z0-9]+$/.test(measurementId || '')) return null;
    const safeMeasurementId = JSON.stringify(measurementId).replace(/</g, '\\u003c');

    return (
        <>
            <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`}
                strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
                {`window.dataLayer = window.dataLayer || []; function gtag(){window.dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', ${safeMeasurementId}, { anonymize_ip: true });`}
            </Script>
        </>
    );
}

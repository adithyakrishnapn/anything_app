import Link from 'next/link';
import { createMetadata } from '../../src/lib/seo';

export const metadata = createMetadata({
    title: 'Message Received | Anything Ventures',
    description: 'Your message has been received by Anything Ventures.',
    path: '/thank-you',
    noindex: true
});

export default async function ThankYouPage({ searchParams }) {
    const params = await searchParams;
    const notificationFailed = params?.notification === 'email-failed';

    return (
        <main className="service-page section-padding">
            <div className="container">
                <h1>Thanks for reaching out</h1>
                <p>
                    {notificationFailed
                        ? 'Your message was saved, but our email alert could not be sent. The team can still review your submission.'
                        : 'Your message has been submitted. We will review the project details you shared.'}
                </p>
                <Link href="/">Return to the home page</Link>
            </div>
        </main>
    );
}

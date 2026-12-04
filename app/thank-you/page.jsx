import Link from 'next/link';
import { createMetadata } from '../../src/lib/seo';

export const metadata = createMetadata({
    title: 'Message Received | Anything Ventures',
    description: 'Your message has been received by Anything Ventures.',
    path: '/thank-you',
    noindex: true
});

export default function ThankYouPage() {
    return (
        <main className="service-page section-padding">
            <div className="container">
                <h1>Thanks for reaching out</h1>
                <p>Your message has been submitted. We will review the project details you shared.</p>
                <Link href="/">Return to the home page</Link>
            </div>
        </main>
    );
}

import Link from 'next/link';
import Breadcrumbs from '../components/Breadcrumbs';
import ContactForm from '../components/ContactForm';

export default function Contact({ contactEmail = 'anythingventures.info@gmail.com' }) {
    return (
        <main className="service-page section-padding">
            <div className="container">
                <Breadcrumbs items={[
                    { label: 'Home', href: '/' },
                    { label: 'Contact', href: '/contact' }
                ]} />
                <header className="service-page-header">
                    <p className="section-eyebrow">Contact</p>
                    <h1>Tell us what you need your software to do</h1>
                    <p className="service-lead">
                        Share your current workflow, product idea, or website requirement. Include the people involved and the problem you want to solve; we will use that context to understand the request.
                    </p>
                </header>
                <div className="contact-layout">
                    <ContactForm />
                    <aside>
                        <h2>Prefer email?</h2>
                        <p>
                            Write to <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
                        </p>
                        <p>
                            You can also explore <Link href="/services">our services</Link> or read <Link href="/blog">practical product guides</Link>.
                        </p>
                    </aside>
                </div>
            </div>
        </main>
    );
}

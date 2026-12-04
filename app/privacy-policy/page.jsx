import Link from 'next/link';
import Breadcrumbs from '../../src/components/Breadcrumbs';
import { createMetadata } from '../../src/lib/seo';

export const metadata = createMetadata({
    title: 'Privacy Policy for Website Visitors | Anything Ventures',
    description:
        'Read how Anything Ventures handles information submitted through this website, why it is used, how to ask questions, and how to request a correction.',
    path: '/privacy-policy'
});

export default function PrivacyPolicyPage() {
    return (
        <main className="service-page section-padding">
            <div className="container">
                <Breadcrumbs items={[
                    { label: 'Home', href: '/' },
                    { label: 'Privacy policy', href: '/privacy-policy' }
                ]} />
                <header className="service-page-header">
                    <h1>Privacy policy</h1>
                    <p className="service-lead">Last updated: [ADD REVIEW DATE]</p>
                </header>
                <article className="service-article">
                    <p>
                        This policy explains how Anything Ventures handles information submitted through this website. The business should review and replace the marked fields with its legal entity, hosting, retention, and contact details before relying on this page as a final legal notice.
                    </p>
                    <section>
                        <h2>Information you submit</h2>
                        <p>
                            When you use the contact form, the website requests your name, email address, and project message. Company and industry details are optional. The form is used to respond to your enquiry and assess the project information you choose to provide.
                        </p>
                    </section>
                    <section>
                        <h2>How information is used and stored</h2>
                        <p>
                            Contact submissions are sent to the website server and stored in its lead-management database so the team can review and respond. The service is hosted by [ADD HOSTING PROVIDERS AND REGION]. The current application records page-view analytics through its server endpoint; third-party analytics should only be described here after it is configured and reviewed.
                        </p>
                        <p>
                            Information is retained for [ADD RETENTION PERIOD] or as long as needed to respond to the enquiry, maintain business records, meet legal obligations, and resolve disputes. Access should be limited to team members who need the information for those purposes.
                        </p>
                    </section>
                    <section>
                        <h2>Sharing and security</h2>
                        <p>
                            Information may be processed by service providers needed to operate the website, database, hosting, email, or security controls. Add the actual providers and applicable locations here before publication. Do not send sensitive personal, financial, or health information through the contact form.
                        </p>
                        <p>
                            Reasonable technical and organizational measures are used to protect information, but no internet transmission or storage system can be represented as completely secure.
                        </p>
                    </section>
                    <section>
                        <h2>Your choices and contact</h2>
                        <p>
                            To ask about, correct, or request deletion of information you submitted, contact <a href="mailto:anythingventures.info@gmail.com">anythingventures.info@gmail.com</a>. Add the responsible legal entity and any applicable privacy contact here: [ADD REAL DATA].
                        </p>
                        <p>For project enquiries, use the <Link href="/contact">contact form</Link>.</p>
                    </section>
                </article>
            </div>
        </main>
    );
}

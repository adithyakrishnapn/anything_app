import Link from 'next/link';
import Breadcrumbs from '../../src/components/Breadcrumbs';
import { createMetadata } from '../../src/lib/seo';

export const metadata = createMetadata({
    title: 'Website Terms of Use for Visitors | Anything Ventures',
    description:
        'Review the terms for using the Anything Ventures website, including informational content, third-party links, intellectual property, and contact details.',
    path: '/terms'
});

export default function TermsPage() {
    return (
        <main className="service-page section-padding">
            <div className="container">
                <Breadcrumbs items={[
                    { label: 'Home', href: '/' },
                    { label: 'Terms of use', href: '/terms' }
                ]} />
                <header className="service-page-header">
                    <h1>Website terms of use</h1>
                    <p className="service-lead">Last updated: [ADD REVIEW DATE]</p>
                </header>
                <article className="service-article">
                    <p>
                        These draft terms describe general use of the Anything Ventures website. The operator should confirm the legal entity, governing law, and contract terms with qualified counsel before treating this page as a final agreement.
                    </p>
                    <section>
                        <h2>Website information</h2>
                        <p>
                            Website content is provided for general information about software, product, and website development services. It is not a project proposal, warranty, or commitment to deliver a particular outcome. Project scope, fees, milestones, ownership, support, and acceptance criteria must be agreed in a separate written agreement.
                        </p>
                    </section>
                    <section>
                        <h2>Permitted use</h2>
                        <p>
                            You may browse the public pages for lawful purposes. Do not attempt to disrupt the service, bypass access controls, upload harmful material, or use the site to submit information you do not have the right to share.
                        </p>
                    </section>
                    <section>
                        <h2>Content and third-party services</h2>
                        <p>
                            Site text, design, and code are owned by or licensed to [ADD LEGAL ENTITY], except where otherwise stated. Third-party links and services are provided for convenience; their availability and terms are controlled by their respective providers.
                        </p>
                    </section>
                    <section>
                        <h2>Updates and contact</h2>
                        <p>
                            These terms may be updated when the website or its services change. Add the business’s registered name, address, governing jurisdiction, and effective date before publication: [ADD REAL DATA].
                        </p>
                        <p>Questions can be sent through the <Link href="/contact">contact page</Link>.</p>
                    </section>
                </article>
            </div>
        </main>
    );
}

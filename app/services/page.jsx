import Link from 'next/link';
import Breadcrumbs from '../../src/components/Breadcrumbs';
import { createMetadata } from '../../src/lib/seo';
import { services } from '../../src/data/services';

export const metadata = createMetadata({
    title: 'Software Development Services | Anything Ventures India',
    description:
        'Explore custom software, SaaS, CRM, inventory, web application, and website development services for Indian businesses and startup founders.',
    path: '/services'
});

export default function Page() {
    return (
        <main className="service-page section-padding">
            <div className="container">
                <Breadcrumbs items={[
                    { label: 'Home', href: '/' },
                    { label: 'Services', href: '/services' }
                ]} />
                <header className="service-page-header">
                    <p className="section-eyebrow">Software for real workflows</p>
                    <h1>Software development services for businesses and founders</h1>
                    <p className="service-lead">
                        We design and build custom systems for operating businesses and software products for founders. Start with the problem you need to solve; choose a service based on the workflow, users, and constraints involved.
                    </p>
                </header>
                <section className="service-overview-grid" aria-label="Our services">
                    {services.map((service) => (
                        <article key={service.slug} className="service-overview-card">
                            <h2>
                                <Link href={`/services/${service.slug}`}>{service.title}</Link>
                            </h2>
                            <p>{service.summary}</p>
                            <Link href={`/services/${service.slug}`}>Explore this service</Link>
                        </article>
                    ))}
                </section>
                <section className="service-overview-secondary">
                    <h2>Not sure where to start?</h2>
                    <p>
                        Tell us how your team works today, where the process breaks down, and what outcome you need. We can help you compare a custom build with existing software and define a sensible first step.
                    </p>
                    <Link className="button-primary" href="/contact">Discuss a project</Link>
                    <p>
                        <Link href="/case-studies">Review case studies</Link> ·{' '}
                        <Link href="/blog">Read practical guides</Link> ·{' '}
                        <Link href="/about">About our approach</Link>
                    </p>
                </section>
            </div>
        </main>
    );
}

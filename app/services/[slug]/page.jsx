import { notFound } from 'next/navigation';
import Link from 'next/link';
import Breadcrumbs from '../../../src/components/Breadcrumbs';
import JsonLd from '../../../src/components/JsonLd';
import { createMetadata, SITE_URL } from '../../../src/lib/seo';
import { services, serviceDeliverySections } from '../../../src/data/services';

function getService(slug) {
    return services.find((service) => service.slug === slug);
}

export function generateStaticParams() {
    return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const service = getService(slug);
    if (!service) return {};

    return createMetadata({
        title: service.seoTitle,
        description: service.description,
        path: `/services/${service.slug}`
    });
}

function FaqSection({ faqs }) {
    return (
        <section>
            <h2>Frequently asked questions</h2>
            {faqs.map((faq) => (
                <article key={faq.question}>
                    <h3>{faq.question}</h3>
                    <p>{faq.answer}</p>
                </article>
            ))}
        </section>
    );
}

export default async function ServicePage({ params }) {
    const { slug } = await params;
    const service = getService(slug);
    if (!service) notFound();

    const breadcrumbs = [
        { label: 'Home', href: '/' },
        { label: 'Services', href: '/services' },
        { label: service.title, href: `/services/${service.slug}` }
    ];
    const serviceData = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: service.title,
        description: service.description,
        url: `${SITE_URL}/services/${service.slug}`,
        provider: {
            '@type': 'Organization',
            name: 'Anything Ventures',
            url: SITE_URL
        },
        areaServed: { '@type': 'Country', name: 'India' }
    };
    const faqData = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: service.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer }
        }))
    };

    return (
        <main className="service-page section-padding">
            <div className="container">
                <Breadcrumbs items={breadcrumbs} />
                <JsonLd data={serviceData} />
                <JsonLd data={faqData} />
                <header className="service-page-header">
                    <p className="section-eyebrow">Software services</p>
                    <h1>{service.title}</h1>
                    <p className="service-lead">{service.summary}</p>
                    <Link className="button-primary" href="/contact">
                        Discuss your project
                    </Link>
                </header>
                <article className="service-article">
                    {service.sections.map((section) => (
                        <section key={section.heading}>
                            <h2>{section.heading}</h2>
                            {section.paragraphs.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </section>
                    ))}
                    {serviceDeliverySections.map((section) => (
                        <section key={section.heading}>
                            <h2>{section.heading}</h2>
                            {section.paragraphs.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </section>
                    ))}
                    <section>
                        <h2>Explore related services</h2>
                        <ul>
                            {services
                                .filter((other) => other.slug !== service.slug)
                                .slice(0, 3)
                                .map((other) => (
                                    <li key={other.slug}>
                                        <Link href={`/services/${other.slug}`}>{other.title}</Link>
                                    </li>
                                ))}
                            <li><Link href="/case-studies">Read case studies</Link></li>
                            <li><Link href="/blog">Read the blog</Link></li>
                            <li><Link href="/about">About Anything Ventures</Link></li>
                        </ul>
                    </section>
                    <FaqSection faqs={service.faqs} />
                </article>
                <aside className="service-contact-cta">
                    <h2>Have a workflow or product in mind?</h2>
                    <p>Share the problem you want to solve and we can discuss a practical first step.</p>
                    <Link className="button-primary" href="/contact">Contact us</Link>
                </aside>
            </div>
        </main>
    );
}

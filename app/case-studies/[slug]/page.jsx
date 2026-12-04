import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import Breadcrumbs from '../../../src/components/Breadcrumbs';
import JsonLd from '../../../src/components/JsonLd';
import { createMetadata, SITE_URL } from '../../../src/lib/seo';
import { getPublishedCaseStudy } from '../../../src/lib/server-api';

export const dynamic = 'force-dynamic';

async function loadCaseStudy(slug) {
    const item = await getPublishedCaseStudy(slug);
    if (item?.redirectTo) permanentRedirect(item.redirectTo);
    if (item && item.slug !== slug) permanentRedirect(`/case-studies/${item.slug}`);
    return item;
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const study = await loadCaseStudy(slug);
    if (!study) {
        return createMetadata({
            title: 'Case Study Not Found | Anything Ventures',
            description: 'This case study could not be found.',
            path: `/case-studies/${slug}`,
            noindex: true
        });
    }

    const canonical = study.canonicalOverride || `${SITE_URL}/case-studies/${encodeURIComponent(study.slug)}`;
    return {
        ...createMetadata({
            title: study.seoTitle || study.title,
            description: study.seoDescription || study.summary,
            path: `/case-studies/${study.slug}`,
            image: study.ogImage || study.gallery?.[0]?.url,
            noindex: study.noindex
        }),
        alternates: {
            canonical,
            languages: { 'en-IN': canonical }
        },
        openGraph: {
            ...createMetadata({
                title: study.seoTitle || study.title,
                description: study.seoDescription || study.summary,
                path: `/case-studies/${study.slug}`,
                image: study.ogImage || study.gallery?.[0]?.url
            }).openGraph,
            type: 'article',
            publishedTime: study.publishedAt,
            modifiedTime: study.updatedAt
        }
    };
}

export default async function CaseStudyPage({ params }) {
    const { slug } = await params;
    const study = await loadCaseStudy(slug);
    if (!study) notFound();

    const canonical = study.canonicalOverride || `${SITE_URL}/case-studies/${encodeURIComponent(study.slug)}`;
    const articleData = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: study.title,
        description: study.seoDescription || study.summary,
        datePublished: study.publishedAt,
        dateModified: study.updatedAt || study.publishedAt,
        image: study.ogImage || study.gallery?.map((image) => image.url),
        mainEntityOfPage: canonical,
        author: { '@type': 'Organization', name: 'Anything Ventures' },
        publisher: { '@type': 'Organization', name: 'Anything Ventures', url: SITE_URL }
    };

    return (
        <main className="service-page section-padding">
            <article className="container case-study-article">
                <Breadcrumbs items={[
                    { label: 'Home', href: '/' },
                    { label: 'Case studies', href: '/case-studies' },
                    { label: study.title, href: `/case-studies/${study.slug}` }
                ]} />
                <JsonLd data={articleData} />
                <header className="article-header">
                    <p className="section-eyebrow">{study.industry || 'Software project'}</p>
                    <h1>{study.title}</h1>
                    <p>{study.summary}</p>
                </header>
                {study.clientName && <p><strong>Client:</strong> {study.clientName}</p>}
                {study.problem && <section><h2>The problem</h2><p>{study.problem}</p></section>}
                {study.solution && <section><h2>The approach</h2><p>{study.solution}</p></section>}
                {study.results?.length > 0 && (
                    <section>
                        <h2>Outcomes</h2>
                        <ul>
                            {study.results.map((result) => (
                                <li key={`${result.label}-${result.value}`}><strong>{result.label}:</strong> {result.value}</li>
                            ))}
                        </ul>
                    </section>
                )}
                {study.content && <section className="article-content"><p>{study.content}</p></section>}
                {study.techStack?.length > 0 && (
                    <section><h2>Technology</h2><p>{study.techStack.join(', ')}</p></section>
                )}
                {study.gallery?.length > 0 && (
                    <section className="case-study-gallery" aria-label="Project images">
                        {study.gallery.map((image) => (
                            <img key={image.url} src={image.url} width="1200" height="800" alt={image.alt} loading="lazy" decoding="async" />
                        ))}
                    </section>
                )}
                {study.testimonial?.quote && (
                    <blockquote>
                        <p>“{study.testimonial.quote}”</p>
                        {study.testimonial.name && (
                            <footer>{study.testimonial.name}{study.testimonial.role ? `, ${study.testimonial.role}` : ''}</footer>
                        )}
                    </blockquote>
                )}
                <aside className="article-internal-links">
                    <h2>Related services</h2>
                    <ul>
                        {(study.relatedServices?.length
                            ? study.relatedServices
                            : ['custom-software-development', 'saas-development', 'web-application-development']
                        ).map((service) => (
                            <li key={service}><Link href={`/services/${service}`}>{service.replace(/-/g, ' ')}</Link></li>
                        ))}
                        <li><Link href="/services">All software services</Link></li>
                        <li><Link href="/blog">Read the blog</Link></li>
                        <li><Link href="/contact">Discuss a project</Link></li>
                    </ul>
                </aside>
            </article>
        </main>
    );
}

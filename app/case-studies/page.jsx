import Link from 'next/link';
import Breadcrumbs from '../../src/components/Breadcrumbs';
import { createMetadata } from '../../src/lib/seo';
import { getPublishedCaseStudies } from '../../src/lib/server-api';

export const dynamic = 'force-dynamic';

export const metadata = createMetadata({
    title: 'Verified Software Project Case Studies | Anything Ventures',
    description:
        'Explore verified software project case studies from Anything Ventures. Client names, project details, and results are published only when approved.',
    path: '/case-studies'
});

export default async function CaseStudiesPage() {
    const studies = await getPublishedCaseStudies();

    return (
        <main className="service-page section-padding">
            <div className="container">
                <Breadcrumbs items={[
                    { label: 'Home', href: '/' },
                    { label: 'Case studies', href: '/case-studies' }
                ]} />
                <header className="service-page-header">
                    <p className="section-eyebrow">Selected software work</p>
                    <h1>Case studies</h1>
                    <p className="service-lead">
                        Project summaries are published after client details and outcomes are verified and approved. We do not invent client names or performance results.
                    </p>
                </header>
                {studies.length ? (
                    <section className="service-overview-grid">
                        {studies.map((study) => (
                            <article key={study.slug} className="service-overview-card">
                                <p className="section-eyebrow">{study.industry || 'Software project'}</p>
                                <h2><Link href={`/case-studies/${study.slug}`}>{study.title}</Link></h2>
                                <p>{study.summary}</p>
                                {study.clientName && <p>Client: {study.clientName}</p>}
                            </article>
                        ))}
                    </section>
                ) : (
                    <section className="case-study-placeholder">
                        <h2>Case study details are being verified</h2>
                        <p>[ADD REAL DATA] Add an approved project, client description, solution, and any evidence-backed outcome through the admin panel.</p>
                    </section>
                )}
                <p className="case-study-next-step">
                    <Link href="/services">Explore software services</Link> ·{' '}
                    <Link href="/contact">Discuss a project</Link> ·{' '}
                    <Link href="/blog">Read the blog</Link>
                </p>
            </div>
        </main>
    );
}

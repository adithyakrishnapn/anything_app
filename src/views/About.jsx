import Link from 'next/link';
import Breadcrumbs from '../components/Breadcrumbs';
import Clients from '../components/Clients';

export default function About({ clients }) {
    return (
        <main className="service-page section-padding">
            <div className="container">
                <Breadcrumbs items={[
                    { label: 'Home', href: '/' },
                    { label: 'About', href: '/about' }
                ]} />
                <header className="service-page-header">
                    <p className="section-eyebrow">About Anything Ventures</p>
                    <h1>Software built around the work people need to do</h1>
                    <p className="service-lead">
                        Anything Ventures is a software development company in India working with operating businesses and startup founders. We help teams turn a process or product idea into a clear, maintainable software system.
                    </p>
                </header>
                <article className="service-article">
                    <section>
                        <h2>Who we work with</h2>
                        <p>
                            Businesses often reach a point where spreadsheets, repeated data entry, and disconnected tools make a core process difficult to manage. The right response is not always a custom application. We help teams understand the workflow, compare available tools, and decide whether a focused software build is justified.
                        </p>
                        <p>
                            We also work with founders who need to test a SaaS or software product with an initial audience. That work starts with the user problem and the smallest complete product journey, not a long list of speculative features. The goal is to create something people can use and learn from, while keeping the next product decisions open.
                        </p>
                    </section>
                    <section>
                        <h2>How we approach software</h2>
                        <p>
                            We make assumptions and trade-offs visible. Discovery covers users, current systems, data, access, integrations, and how the team will judge a useful first release. From there, we define scope and acceptance criteria, build in reviewable increments, test important cases, and prepare a handover that explains how the system is run.
                        </p>
                        <p>
                            Technology should follow the product. Our options include React, Next.js, Node.js, MongoDB, Firebase, and Google Cloud Platform (GCP), selected according to the requirements and deployment context. Not every project needs every tool. We will identify the technologies actually used in a delivered system rather than imply that every project runs on the whole list.
                        </p>
                    </section>
                    <section>
                        <h2>Evidence and client work</h2>
                        <p>
                            We will publish client names, project details, and measurable outcomes only when they are confirmed and approved for public use. Until then, those details remain marked as [ADD REAL DATA]. We do not use placeholder numbers, fabricated testimonials, or unnamed claims as proof.
                        </p>
                        <p>
                            <Link href="/case-studies">Visit the case studies section</Link> for project information as it is verified. For product and process questions, browse the <Link href="/blog">blog</Link> or review our <Link href="/services">software services</Link>.
                        </p>
                    </section>
                    <section>
                        <h2>Talk through your project</h2>
                        <p>
                            If you are deciding between an off-the-shelf product and a custom build, or planning a SaaS MVP, share the users, workflow, constraints, and questions you have. We can use that context to outline a practical next step.
                        </p>
                        <Link className="button-primary" href="/contact">Contact Anything Ventures</Link>
                    </section>
                </article>
                <Clients clients={clients} />
            </div>
        </main>
    );
}

import Link from 'next/link';
import { services } from '../data/services';

const Services = () => {
    return (
        <section className="section-padding" style={{ background: '#fff' }}>
            <div className="container">
                <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', letterSpacing: '-0.02em' }}>Software services for two kinds of work</h2>
                    <p style={{ color: '#666', maxWidth: '600px', margin: '0 auto' }}>
                        Replace manual business workflows or turn a product idea into a working first release.
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '2rem'
                }}>
                    {services.map((service) => (
                        <div
                            key={service.slug}
                            className="home-service-card"
                            style={{
                                padding: '2.5rem',
                                background: '#f9f9f9',
                                borderRadius: '16px',
                                cursor: 'pointer',
                                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                                border: '1px solid transparent'
                            }}
                        >
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.8rem' }}>
                                <Link href={`/services/${service.slug}`}>{service.title}</Link>
                            </h3>
                            <p style={{ color: '#666', lineHeight: 1.5 }}>{service.summary}</p>
                            <Link href={`/services/${service.slug}`} style={{ display: 'inline-block', marginTop: '1rem' }}>
                                Learn about this service
                            </Link>
                        </div>
                    ))}
                </div>
                <p style={{ textAlign: 'center', marginTop: '2rem' }}>
                    <Link href="/services">See all software services</Link>
                </p>
            </div>
        </section>
    );
};

export default Services;

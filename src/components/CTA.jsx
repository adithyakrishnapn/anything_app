import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const CTA = () => {
    return (
        <section className="cta-section">
            <div className="container">
                <div className="cta-card">
                    <div className="cta-content">
                        <h2 className="cta-title">
                            Start with the problem, not a feature list.
                        </h2>
                        <p className="cta-desc">
                            Tell us how your business works today or what you want your product to help people do.
                        </p>

                        <Link href="/contact" style={{ textDecoration: 'none' }}>
                            <span className="cta-button">
                                Discuss your project <ArrowRight size={20} />
                            </span>
                        </Link>
                    </div>

                    {/* Abstract Shapes */}
                    <div className="cta-bg-shapes" />
                </div>
            </div>
        </section>
    );
};

export default CTA;

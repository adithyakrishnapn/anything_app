import { CheckCircle2, Zap, Code2, MessageSquare } from 'lucide-react';

const WhyChooseUs = () => {
    const features = [
        {
            icon: <Zap size={32} color="#FBBF24" />,
            title: 'Understand the workflow',
            desc: 'Map the people, information, and handoffs involved before deciding what to build.'
        },
        {
            icon: <CheckCircle2 size={32} color="#10B981" />,
            title: 'Keep scope practical',
            desc: 'Prioritize a useful first release and make dependencies and trade-offs visible.'
        },
        {
            icon: <Code2 size={32} color="#3B82F6" />,
            title: 'Build for real use',
            desc: 'Consider permissions, accessibility, integrations, and the less common cases.'
        },
        {
            icon: <MessageSquare size={32} color="#EC4899" />,
            title: 'Clear handover',
            desc: 'Document the code, deployment, and operating decisions your team needs to maintain the product.'
        },
    ];

    return (
        <section className="section-padding">
            <div className="container">
                <div style={{
                    background: '#111',
                    borderRadius: '24px',
                    padding: '4rem 2rem',
                    color: '#fff',
                    textAlign: 'center',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    {/* Background Glow */}
                    <div style={{
                        position: 'absolute',
                        top: '-50%',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '600px',
                        height: '600px',
                        background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0) 70%)',
                        pointerEvents: 'none'
                    }} />

                    <div
                        style={{ position: 'relative', zIndex: 1, marginBottom: '3rem' }}
                    >
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>A practical software delivery approach</h2>
                        <p style={{ color: '#ccc', maxWidth: '600px', margin: '0 auto' }}>
                            Make the requirements clear, test the important journeys, and keep the system maintainable.
                        </p>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '2rem',
                        position: 'relative',
                        zIndex: 1
                    }}>
                        {features.map((feature) => (
                            <div
                                key={feature.title}
                                style={{
                                    background: 'rgba(255,255,255,0.05)',
                                    padding: '2rem',
                                    borderRadius: '16px',
                                    backdropFilter: 'blur(10px)',
                                    textAlign: 'left'
                                }}
                            >
                                <div style={{ marginBottom: '1.5rem' }}>{feature.icon}</div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.8rem', fontWeight: 600 }}>{feature.title}</h3>
                                <p style={{ color: '#aaa', fontSize: '0.95rem', lineHeight: 1.6 }}>{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;

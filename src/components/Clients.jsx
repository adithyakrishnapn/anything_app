const Clients = ({ clients = [] }) => {
    return (
        <section className="section-padding clients-section">
            <div className="container">
                <div className="clients-header">
                    <div>
                        <span className="clients-kicker">Selected work</span>
                        <h2 className="clients-title">Selected clients</h2>
                    </div>
                    <p className="clients-desc">
                        Client information appears here after it has been confirmed and approved for publication.
                    </p>
                </div>

                <div className="clients-shell">
                    <div className="clients-grid">
                        {clients.length ? clients.map((client) => (
                            <div
                                key={client._id || client.id || client.name}
                                className="clients-card"
                            >
                                {client.logo ? (
                                    <img src={client.logo} width="180" height="80" loading="lazy" decoding="async" alt={client.logoAlt || client.name} />
                                ) : (
                                    <div className="clients-name">{client.name}</div>
                                )}
                                {client.industry && <div className="clients-meta">{client.industry}</div>}
                                {client.description && <p className="clients-result">{client.description}</p>}
                                {client.websiteUrl && (
                                    <a href={client.websiteUrl} rel="noopener noreferrer">
                                        Visit website
                                    </a>
                                )}
                            </div>
                        )) : (
                            <div className="clients-card">
                                <div className="clients-name">[ADD REAL DATA]</div>
                                <div className="clients-meta">Approved client name and logo</div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Clients;

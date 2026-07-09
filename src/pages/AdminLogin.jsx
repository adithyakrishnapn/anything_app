import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { apiPost } from '../lib/api';
import { setAccessToken } from '../lib/auth';

function AdminLogin() {
    const navigate = useNavigate();
    const location = useLocation();
    const [formState, setFormState] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        setFormState((prev) => ({
            ...prev,
            [event.target.name]: event.target.value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');
        setLoading(true);

        try {
            const data = await apiPost('/auth/login', {
                email: formState.email,
                password: formState.password
            });

            if (!data?.accessToken) {
                throw new Error('Invalid response from server.');
            }

            setAccessToken(data.accessToken);
            const next = location.state?.from || '/admin';
            navigate(next, { replace: true });
        } catch (err) {
            setError(err?.message || 'Unable to sign in. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="admin-login section-padding">
            <Helmet>
                <meta name="robots" content="noindex,nofollow" />
                <meta name="googlebot" content="noindex,nofollow" />
                <title>Admin Login | Anything Ventures</title>
            </Helmet>
            <div className="admin-login-shell">
                <div className="admin-login-card">
                    <div className="admin-login-header">
                        <p className="admin-login-kicker">Admin Access</p>
                        <h1 className="admin-login-title">Sign in to continue</h1>
                        <p className="admin-login-subtitle">
                            Use your admin credentials to manage content and requests.
                        </p>
                    </div>
                    <form className="admin-login-form" onSubmit={handleSubmit}>
                        <label className="admin-login-label" htmlFor="admin-email">
                            Email
                        </label>
                        <input
                            className="admin-login-input"
                            type="email"
                            id="admin-email"
                            name="email"
                            placeholder="admin@anythingapp.com"
                            autoComplete="username"
                            value={formState.email}
                            onChange={handleChange}
                            required
                        />
                        <label className="admin-login-label" htmlFor="admin-password">
                            Password
                        </label>
                        <input
                            className="admin-login-input"
                            type="password"
                            id="admin-password"
                            name="password"
                            placeholder="Enter password"
                            autoComplete="current-password"
                            value={formState.password}
                            onChange={handleChange}
                            required
                        />
                        {error && <p className="admin-login-error">{error}</p>}
                        <div className="admin-login-row">
                            <label className="admin-login-remember">
                                <input type="checkbox" name="remember" />
                                Remember me
                            </label>
                            <button type="button" className="admin-login-link">
                                Forgot password?
                            </button>
                        </div>
                        <button type="submit" className="admin-login-button">
                            {loading ? 'Signing in...' : 'Sign in'}
                        </button>
                        <p className="admin-login-note">Need access? Contact the site owner.</p>
                    </form>
                </div>
                <div className="admin-login-panel">
                    <div className="admin-login-panel-content">
                        <p className="admin-login-panel-label">AnythingApp Admin</p>
                        <h2 className="admin-login-panel-title">Keep projects moving.</h2>
                        <p className="admin-login-panel-text">
                            Review new leads, update templates, and monitor requests from one secure place.
                        </p>
                        <div className="admin-login-panel-metrics">
                            <div>
                                <span className="admin-login-metric-value">24/7</span>
                                <span className="admin-login-metric-label">Monitoring</span>
                            </div>
                            <div>
                                <span className="admin-login-metric-value">50+</span>
                                <span className="admin-login-metric-label">Templates</span>
                            </div>
                            <div>
                                <span className="admin-login-metric-value">1 hr</span>
                                <span className="admin-login-metric-label">Avg response</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default AdminLogin;

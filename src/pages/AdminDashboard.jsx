import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import {
    ArrowUpRight,
    BarChart3,
    BellRing,
    BookOpen,
    Mail,
    Plus,
    RefreshCcw,
    Send,
    Sparkles,
    Trash2,
    Users,
    Search,
    PencilLine,
    Globe,
    Activity,
    CircleSlash2,
    CircleCheck,
} from 'lucide-react';
import { apiDelete, apiGet, apiPost, apiPut } from '../lib/api';
import { sendEmail } from '../components/EmailJs';
import { siteUrl } from '../helper/SiteHelper';

const blankLead = {
    name: '',
    email: '',
    phone: '',
    company: '',
    industry: '',
    source: 'manual',
    status: 'new',
    message: '',
    notes: '',
    nextFollowupAt: ''
};

function formatCount(value) {
    return Number(value || 0).toLocaleString();
}

function formatDate(value) {
    if (!value) return 'Never';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return 'Never';
    return date.toLocaleString([], {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit'
    });
}

function buildFollowupCopy(lead) {
    const firstName = (lead?.name || 'there').split(' ')[0];
    const projectLine = lead?.industry ? `for your ${lead.industry} project` : 'for your project';

    return {
        subject: `Following up on your website request, ${firstName}`,
        body: `Hi ${firstName},\n\nThanks again for reaching out to Anything Ventures ${projectLine}. I wanted to follow up with a short note and make the next step easy.\n\nIf you are ready, we can review your goals, share a tailored direction, and map the fastest path to launch.\n\nReply to this email with a good time, and we will take it from there.\n\nWarm regards,\nAnything Ventures Team`
    };
}

function AdminDashboard() {
    const [summary, setSummary] = useState(null);
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [activeLeadId, setActiveLeadId] = useState('');
    const [leadForm, setLeadForm] = useState(blankLead);
    const [emailDraft, setEmailDraft] = useState({ subject: '', body: '' });
    const [savingLead, setSavingLead] = useState(false);
    const [deletingLead, setDeletingLead] = useState(false);
    const [sendingEmail, setSendingEmail] = useState(false);
    const [notice, setNotice] = useState('');

    const selectedLead = useMemo(() => {
        if (!activeLeadId) return null;
        return leads.find((lead) => (lead._id || lead.id) === activeLeadId) || null;
    }, [activeLeadId, leads]);

    const topPages = summary?.topPages || [];
    const topBlogs = summary?.topBlogs || [];
    const leadStatusBreakdown = summary?.leadStatusBreakdown || [];
    const metrics = summary?.metrics || {};

    const loadData = useCallback(async () => {
        setLoading(true);
        setError('');

        try {
            const params = new URLSearchParams({ limit: '100' });
            if (search.trim()) params.set('search', search.trim());
            if (statusFilter !== 'all') params.set('status', statusFilter);

            const [summaryData, leadData] = await Promise.all([
                apiGet('/admin/dashboard'),
                apiGet(`/admin/leads?${params.toString()}`)
            ]);

            setSummary(summaryData);
            setLeads(Array.isArray(leadData?.items) ? leadData.items : []);
        } catch (err) {
            setError(err?.message || 'Unable to load dashboard data.');
        } finally {
            setLoading(false);
        }
    }, [search, statusFilter]);

    useEffect(() => {
        loadData();
    }, [loadData]);

    useEffect(() => {
        if (selectedLead) {
            setLeadForm({
                name: selectedLead.name || '',
                email: selectedLead.email || '',
                phone: selectedLead.phone || '',
                company: selectedLead.company || '',
                industry: selectedLead.industry || '',
                source: selectedLead.source || 'manual',
                status: selectedLead.status || 'new',
                message: selectedLead.message || '',
                notes: selectedLead.notes || '',
                nextFollowupAt: selectedLead.nextFollowupAt ? String(selectedLead.nextFollowupAt).slice(0, 16) : ''
            });
            setEmailDraft(buildFollowupCopy(selectedLead));
        } else if (!activeLeadId) {
            setLeadForm(blankLead);
            setEmailDraft({ subject: '', body: '' });
        }
    }, [activeLeadId, selectedLead]);

    useEffect(() => {
        if (!activeLeadId && leads.length > 0) {
            setActiveLeadId(leads[0]._id || leads[0].id || '');
        }
    }, [activeLeadId, leads]);

    const handleFormChange = (event) => {
        const { name, value } = event.target;
        setLeadForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleEmailChange = (event) => {
        const { name, value } = event.target;
        setEmailDraft((prev) => ({ ...prev, [name]: value }));
    };

    const handleNewLead = () => {
        setActiveLeadId('');
        setLeadForm(blankLead);
        setEmailDraft({ subject: '', body: '' });
        setNotice('');
    };

    const handleSelectLead = (lead) => {
        setActiveLeadId(lead._id || lead.id || '');
        setNotice('');
    };

    const saveLead = async (event) => {
        event.preventDefault();
        setSavingLead(true);
        setNotice('');

        const payload = {
            ...leadForm,
            nextFollowupAt: leadForm.nextFollowupAt || undefined
        };

        try {
            if (activeLeadId) {
                await apiPut(`/admin/leads/${activeLeadId}`, payload);
                setNotice('Lead updated successfully.');
            } else {
                const created = await apiPost('/admin/leads', payload);
                const createdLead = created?.lead;
                if (createdLead?._id || createdLead?.id) {
                    setActiveLeadId(createdLead._id || createdLead.id);
                }
                setNotice('Lead added successfully.');
            }
            await loadData();
        } catch (err) {
            setError(err?.message || 'Unable to save lead.');
        } finally {
            setSavingLead(false);
        }
    };

    const removeLead = async () => {
        if (!activeLeadId) return;
        const confirmed = window.confirm('Delete this lead? This cannot be undone.');
        if (!confirmed) return;

        setDeletingLead(true);
        setNotice('');

        try {
            await apiDelete(`/admin/leads/${activeLeadId}`);
            setActiveLeadId('');
            setLeadForm(blankLead);
            setEmailDraft({ subject: '', body: '' });
            setNotice('Lead deleted.');
            await loadData();
        } catch (err) {
            setError(err?.message || 'Unable to delete lead.');
        } finally {
            setDeletingLead(false);
        }
    };

    const sendFollowup = async () => {
        if (!selectedLead) return;
        setSendingEmail(true);
        setNotice('');

        try {
            await sendEmail({
                from_name: 'Anything Ventures Team',
                email: selectedLead.email,
                subject: emailDraft.subject,
                message: emailDraft.body,
                industry: selectedLead.industry,
                lead_name: selectedLead.name,
                lead_company: selectedLead.company
            });

            await apiPost(`/admin/leads/${selectedLead._id || selectedLead.id}/followup`, {
                subject: emailDraft.subject,
                message: emailDraft.body
            });

            setNotice('Follow-up sent and logged.');
            await loadData();
        } catch (err) {
            setError(err?.message || 'Unable to send follow-up.');
        } finally {
            setSendingEmail(false);
        }
    };

    return (
        <main className="admin-dashboard">
            <Helmet>
                <title>Admin Dashboard | Anything Ventures</title>
                <meta name="robots" content="noindex,nofollow" />
                <meta name="googlebot" content="noindex,nofollow" />
                <meta name="description" content="Private Anything Ventures admin dashboard for leads, visits, and follow-ups." />
                <link rel="canonical" href={`${siteUrl}/admin`} />
            </Helmet>

            <div className="admin-dashboard-shell">
                <section className="admin-hero panel-surface">
                    <div>
                        <p className="admin-kicker"><Sparkles size={14} /> Private operations</p>
                        <h1 className="admin-title">Dashboard for leads, visits, and follow-ups.</h1>
                        <p className="admin-subtitle">
                            Monitor traffic, review inquiries, update lead status, and send polished follow-up emails from one workspace.
                        </p>
                    </div>
                    <div className="admin-hero-actions">
                        <button className="admin-primary-button" type="button" onClick={handleNewLead}>
                            <Plus size={16} /> New lead
                        </button>
                        <button className="admin-secondary-button" type="button" onClick={loadData}>
                            <RefreshCcw size={16} /> Refresh
                        </button>
                    </div>
                </section>

                <section className="admin-metrics-grid">
                    <article className="admin-metric-card panel-surface">
                        <span className="admin-metric-icon"><Globe size={18} /></span>
                        <strong>{formatCount(metrics.visits)}</strong>
                        <span>Website visits</span>
                    </article>
                    <article className="admin-metric-card panel-surface">
                        <span className="admin-metric-icon"><BookOpen size={18} /></span>
                        <strong>{formatCount(metrics.blogViews)}</strong>
                        <span>Blog views</span>
                    </article>
                    <article className="admin-metric-card panel-surface">
                        <span className="admin-metric-icon"><Users size={18} /></span>
                        <strong>{formatCount(metrics.totalLeads)}</strong>
                        <span>Total leads</span>
                    </article>
                    <article className="admin-metric-card panel-surface">
                        <span className="admin-metric-icon"><BellRing size={18} /></span>
                        <strong>{formatCount(metrics.newLeads)}</strong>
                        <span>New leads</span>
                    </article>
                </section>

                {error && <div className="admin-banner is-error">{error}</div>}
                {notice && <div className="admin-banner is-success">{notice}</div>}

                <section className="admin-grid">
                    <div className="admin-column">
                        <article className="panel-surface admin-panel">
                            <div className="admin-panel-header">
                                <div>
                                    <p className="admin-panel-kicker"><Activity size={14} /> Live queue</p>
                                    <h2>Leads</h2>
                                </div>
                                <div className="admin-filter-group">
                                    <label className="admin-search">
                                        <Search size={16} />
                                        <input
                                            type="search"
                                            placeholder="Search leads"
                                            value={search}
                                            onChange={(event) => setSearch(event.target.value)}
                                        />
                                    </label>
                                    <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                                        <option value="all">All statuses</option>
                                        <option value="new">New</option>
                                        <option value="contacted">Contacted</option>
                                        <option value="qualified">Qualified</option>
                                        <option value="won">Won</option>
                                        <option value="lost">Lost</option>
                                    </select>
                                </div>
                            </div>

                            {loading ? (
                                <div className="admin-empty">Loading dashboard data...</div>
                            ) : leads.length === 0 ? (
                                <div className="admin-empty">No leads yet. New submissions will appear here.</div>
                            ) : (
                                <div className="admin-lead-list">
                                    {leads.map((lead) => {
                                        const leadId = lead._id || lead.id;
                                        const isActive = leadId === activeLeadId;
                                        return (
                                            <button
                                                key={leadId}
                                                type="button"
                                                className={`admin-lead-card ${isActive ? 'is-active' : ''}`}
                                                onClick={() => handleSelectLead(lead)}
                                            >
                                                <div className="admin-lead-card-top">
                                                    <div>
                                                        <h3>{lead.name}</h3>
                                                        <p>{lead.email}</p>
                                                    </div>
                                                    <span className={`admin-status is-${lead.status || 'new'}`}>{lead.status || 'new'}</span>
                                                </div>
                                                <div className="admin-lead-meta">
                                                    <span>{lead.company || lead.industry || 'Direct inquiry'}</span>
                                                    <span>{lead.followupCount || 0} follow-ups</span>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </article>

                        <article className="panel-surface admin-panel">
                            <div className="admin-panel-header">
                                <div>
                                    <p className="admin-panel-kicker"><BarChart3 size={14} /> Traffic overview</p>
                                    <h2>Top pages</h2>
                                </div>
                            </div>
                            <div className="admin-list-card">
                                {topPages.length === 0 ? (
                                    <p className="admin-empty-inline">No traffic metrics yet.</p>
                                ) : (
                                    topPages.map((item) => (
                                        <div className="admin-list-row" key={`${item.kind}-${item.key}`}>
                                            <div>
                                                <strong>{item.title || item.key}</strong>
                                                <p>{item.kind === 'blog' ? 'Blog view' : 'Page view'}</p>
                                            </div>
                                            <span>{formatCount(item.count)}</span>
                                        </div>
                                    ))
                                )}
                            </div>
                            <div className="admin-divider" />
                            <div className="admin-list-card">
                                {topBlogs.length === 0 ? (
                                    <p className="admin-empty-inline">No blog metrics yet.</p>
                                ) : (
                                    topBlogs.map((item) => (
                                        <div className="admin-list-row" key={`${item.kind}-${item.key}`}>
                                            <div>
                                                <strong>{item.title || item.key}</strong>
                                                <p>Blog view count</p>
                                            </div>
                                            <span>{formatCount(item.count)}</span>
                                        </div>
                                    ))
                                )}
                            </div>
                        </article>
                    </div>

                    <div className="admin-column">
                        <article className="panel-surface admin-panel">
                            <div className="admin-panel-header">
                                <div>
                                    <p className="admin-panel-kicker"><PencilLine size={14} /> Lead editor</p>
                                    <h2>{selectedLead ? 'Update lead' : 'Add a lead'}</h2>
                                </div>
                                {selectedLead && (
                                    <button className="admin-danger-button" type="button" onClick={removeLead} disabled={deletingLead}>
                                        <Trash2 size={16} /> {deletingLead ? 'Deleting...' : 'Delete'}
                                    </button>
                                )}
                            </div>

                            <form className="admin-form" onSubmit={saveLead}>
                                <div className="admin-form-grid">
                                    <label>
                                        <span>Name</span>
                                        <input name="name" value={leadForm.name} onChange={handleFormChange} required />
                                    </label>
                                    <label>
                                        <span>Email</span>
                                        <input type="email" name="email" value={leadForm.email} onChange={handleFormChange} required />
                                    </label>
                                    <label>
                                        <span>Company</span>
                                        <input name="company" value={leadForm.company} onChange={handleFormChange} />
                                    </label>
                                    <label>
                                        <span>Phone</span>
                                        <input name="phone" value={leadForm.phone} onChange={handleFormChange} />
                                    </label>
                                    <label>
                                        <span>Industry</span>
                                        <input name="industry" value={leadForm.industry} onChange={handleFormChange} />
                                    </label>
                                    <label>
                                        <span>Status</span>
                                        <select name="status" value={leadForm.status} onChange={handleFormChange}>
                                            <option value="new">New</option>
                                            <option value="contacted">Contacted</option>
                                            <option value="qualified">Qualified</option>
                                            <option value="won">Won</option>
                                            <option value="lost">Lost</option>
                                        </select>
                                    </label>
                                </div>
                                <label>
                                    <span>Notes</span>
                                    <textarea name="notes" rows="4" value={leadForm.notes} onChange={handleFormChange} placeholder="Capture internal notes, call context, or next steps." />
                                </label>
                                <label>
                                    <span>Next follow-up</span>
                                    <input type="datetime-local" name="nextFollowupAt" value={leadForm.nextFollowupAt} onChange={handleFormChange} />
                                </label>
                                <label>
                                    <span>Source</span>
                                    <input name="source" value={leadForm.source} onChange={handleFormChange} />
                                </label>
                                <label>
                                    <span>Inquiry message</span>
                                    <textarea name="message" rows="5" value={leadForm.message} onChange={handleFormChange} />
                                </label>

                                <div className="admin-form-actions">
                                    <button className="admin-primary-button" type="submit" disabled={savingLead}>
                                        {savingLead ? 'Saving...' : activeLeadId ? 'Update lead' : 'Create lead'}
                                    </button>
                                    <button className="admin-secondary-button" type="button" onClick={handleNewLead}>
                                        Reset
                                    </button>
                                </div>
                            </form>
                        </article>

                        <article className="panel-surface admin-panel admin-mail-panel">
                            <div className="admin-panel-header">
                                <div>
                                    <p className="admin-panel-kicker"><Mail size={14} /> Follow-up studio</p>
                                    <h2>Send a polished email</h2>
                                </div>
                                <span className="admin-followup-note">
                                    {selectedLead ? `To ${selectedLead.email}` : 'Select a lead to compose'}
                                </span>
                            </div>

                            <div className="admin-email-preview">
                                <div className="admin-email-header">
                                    <div>
                                        <strong>Anything Ventures</strong>
                                        <p>Follow-up sequence</p>
                                    </div>
                                    <span>{selectedLead ? selectedLead.name : 'No lead selected'}</span>
                                </div>
                                <label>
                                    <span>Subject</span>
                                    <input name="subject" value={emailDraft.subject} onChange={handleEmailChange} placeholder="Following up on your website request" />
                                </label>
                                <label>
                                    <span>Email copy</span>
                                    <textarea name="body" rows="9" value={emailDraft.body} onChange={handleEmailChange} placeholder="Write a thoughtful follow-up message." />
                                </label>

                                <div className="admin-email-render">
                                    <p className="admin-email-render-label">Preview</p>
                                    <h3>{emailDraft.subject || 'Subject line preview'}</h3>
                                    <pre>{emailDraft.body || 'Compose the message you want to send.'}</pre>
                                </div>

                                <div className="admin-form-actions">
                                    <button className="admin-primary-button" type="button" onClick={sendFollowup} disabled={!selectedLead || sendingEmail}>
                                        <Send size={16} /> {sendingEmail ? 'Sending...' : 'Send follow-up'}
                                    </button>
                                    <button className="admin-secondary-button" type="button" onClick={() => setEmailDraft(buildFollowupCopy(selectedLead || {}))} disabled={!selectedLead}>
                                        <ArrowUpRight size={16} /> Use template
                                    </button>
                                </div>
                            </div>
                        </article>

                        <article className="panel-surface admin-panel">
                            <div className="admin-panel-header">
                                <div>
                                    <p className="admin-panel-kicker"><CircleCheck size={14} /> Lead pipeline</p>
                                    <h2>Status breakdown</h2>
                                </div>
                            </div>
                            <div className="admin-status-grid">
                                {leadStatusBreakdown.map((item) => (
                                    <div className="admin-status-row" key={item.status}>
                                        <span className={`admin-status is-${item.status}`}>{item.status}</span>
                                        <strong>{formatCount(item.total)}</strong>
                                    </div>
                                ))}
                            </div>
                        </article>

                        <article className="panel-surface admin-panel">
                            <div className="admin-panel-header">
                                <div>
                                    <p className="admin-panel-kicker"><CircleSlash2 size={14} /> Recent activity</p>
                                    <h2>Latest metrics</h2>
                                </div>
                            </div>
                            <div className="admin-activity-list">
                                {(summary?.recentViews || []).map((item) => (
                                    <div className="admin-activity-row" key={`${item.kind}-${item.key}-${item.lastViewedAt}`}>
                                        <div>
                                            <strong>{item.title || item.key}</strong>
                                            <p>{item.kind === 'blog' ? 'Blog' : 'Page'} • Last seen {formatDate(item.lastViewedAt)}</p>
                                        </div>
                                        <span>{formatCount(item.count)}</span>
                                    </div>
                                ))}
                                {(summary?.recentViews || []).length === 0 && <p className="admin-empty-inline">No recent views yet.</p>}
                            </div>
                        </article>
                    </div>
                </section>
            </div>
        </main>
    );
}

export default AdminDashboard;
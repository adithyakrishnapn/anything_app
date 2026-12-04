'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { apiDelete, apiFetch, apiGet, apiPost, apiPut } from '../lib/api';

const EMPTY_FORM = {
    title: '',
    slug: '',
    excerpt: '',
    summary: '',
    content: '',
    category: '',
    tags: '',
    coverImage: '',
    featuredImageAlt: '',
    ogImage: '',
    authorName: 'Anything Ventures Editorial Team',
    status: 'draft',
    seoTitle: '',
    seoDescription: '',
    canonicalOverride: '',
    noindex: false,
    faqs: '[]',
    relatedLinks: '[]',
    clientName: '',
    industry: '',
    problem: '',
    solution: '',
    techStack: '',
    results: '[]',
    duration: '',
    testimonialQuote: '',
    testimonialName: '',
    testimonialRole: '',
    gallery: '[]',
    liveUrl: '',
    relatedServices: '',
    name: '',
    logo: '',
    logoAlt: '',
    websiteUrl: '',
    description: '',
    displayOrder: 0,
    visible: true,
    source: '',
    destination: '',
    statusCode: 301,
    active: true,
    defaultTitle: '',
    defaultDescription: '',
    contactEmail: '',
    contactPhone: '',
    socialLinks: '{}',
    gaMeasurementId: '',
    gscVerification: '',
    password: '',
    role: 'editor',
    scheduledAt: ''
};

const TABS = [
    { id: 'blogs', label: 'Blogs', editors: true },
    { id: 'case-studies', label: 'Case studies', editors: true },
    { id: 'clients', label: 'Clients', editors: false },
    { id: 'media', label: 'Media library', editors: true },
    { id: 'categories', label: 'Categories', editors: true },
    { id: 'submissions', label: 'Submissions', editors: false },
    { id: 'redirects', label: 'Redirects', editors: false },
    { id: 'settings', label: 'Site settings', editors: false },
    { id: 'users', label: 'Users', editors: false }
];

function toSlug(value) {
    return value.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');
}

function safeJson(value, fallback) {
    if (!value?.trim()) return fallback;
    try {
        return JSON.parse(value || '');
    } catch {
        throw new Error('A JSON field is invalid. Check the FAQ, links, results, gallery, or social links format.');
    }
}

function itemId(item) {
    return item?._id || item?.id || '';
}

function formFromItem(tab, item) {
    if (!item) return { ...EMPTY_FORM };
    if (tab === 'settings') return { ...EMPTY_FORM, ...item, socialLinks: JSON.stringify(item.socialLinks || {}, null, 2) };
    return {
        ...EMPTY_FORM,
        ...item,
        tags: Array.isArray(item.tags) ? item.tags.join(', ') : '',
        techStack: Array.isArray(item.techStack) ? item.techStack.join(', ') : '',
        relatedServices: Array.isArray(item.relatedServices) ? item.relatedServices.join(', ') : '',
        faqs: JSON.stringify(item.faqs || [], null, 2),
        relatedLinks: JSON.stringify(item.relatedLinks || [], null, 2),
        results: JSON.stringify(item.results || [], null, 2),
        gallery: JSON.stringify(item.gallery || [], null, 2),
        testimonialQuote: item.testimonial?.quote || '',
        testimonialName: item.testimonial?.name || '',
        testimonialRole: item.testimonial?.role || '',
        scheduledAt: item.scheduledAt ? new Date(item.scheduledAt).toISOString().slice(0, 16) : '',
        caseStudy: item.caseStudy?._id || item.caseStudy || ''
    };
}

function seoChecks(form, tab) {
    const text = form.content || form.solution || '';
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    const firstParagraph = text.split(/\n\s*\n/).find(Boolean)?.replace(/[#*_`[\]()]/g, ' ').toLowerCase() || '';
    const topic = (form.title || form.name || '').toLowerCase().split(/\s+/).find((word) => word.length > 3) || '';
    const h1Count = (text.match(/^#\s+/gm) || []).length;
    const internalLinks = (text.match(/\]\(\/[^)]+\)/g) || []).length
        + (form.relatedLinks.match(/"href"\s*:\s*"\/[^"]+"/g) || []).length;
    const checks = [
        ['Title is 50–60 characters', form.seoTitle.length >= 50 && form.seoTitle.length <= 60],
        ['Description is 140–160 characters', form.seoDescription.length >= 140 && form.seoDescription.length <= 160],
        ['One H1 in rendered page', Boolean(form.title || form.name) && h1Count === 0],
        ['Main topic appears in title and slug', Boolean(topic && form.slug && form.slug.includes(topic.replace(/[^a-z0-9-]/g, '')))],
        ['First paragraph includes topic', Boolean(topic && firstParagraph.includes(topic))],
        ['Image alt text is present', !form.coverImage || Boolean(form.featuredImageAlt)],
        ['Three or more contextual internal links', internalLinks >= 3 || tab === 'case-studies'],
        ['At least 600 words of body copy', words >= 600],
        ['Canonical is set or self-canonical', Boolean(form.slug || form.canonicalOverride)],
        ['Slug is lowercase and hyphenated', /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(form.slug)]
    ];
    const score = Math.round(checks.filter(([, passed]) => passed).length * 100 / checks.length);
    return { checks, score };
}

function Field({ label, name, value, onChange, type = 'text', required = false, ...props }) {
    const id = `content-${name}`;
    return (
        <label className="content-field" htmlFor={id}>
            <span>{label}{required ? ' *' : ''}</span>
            <input id={id} name={name} type={type} value={value ?? ''} onChange={onChange} required={required} {...props} />
        </label>
    );
}

function TextArea({ label, name, value, onChange, rows = 4, required = false, ...props }) {
    const id = `content-${name}`;
    return (
        <label className="content-field" htmlFor={id}>
            <span>{label}{required ? ' *' : ''}</span>
            <textarea id={id} name={name} value={value ?? ''} onChange={onChange} rows={rows} required={required} {...props} />
        </label>
    );
}

export default function AdminContent() {
    const [tab, setTab] = useState('blogs');
    const [role, setRole] = useState('editor');
    const [items, setItems] = useState([]);
    const [form, setForm] = useState({ ...EMPTY_FORM });
    const [editingId, setEditingId] = useState('');
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [notice, setNotice] = useState('');
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);
    const [uploadAlt, setUploadAlt] = useState('');
    const [slugLocked, setSlugLocked] = useState(false);

    const visibleTabs = useMemo(
        () => TABS.filter((item) => item.editors || role === 'admin'),
        [role]
    );
    const checks = useMemo(() => seoChecks(form, tab), [form, tab]);

    const loadItems = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const params = new URLSearchParams({ page: String(page), limit: '25' });
            if (search.trim()) params.set('search', search.trim());
            if (statusFilter) params.set('status', statusFilter);
            const endpoint = {
                blogs: `/admin/content/blogs?${params}`,
                'case-studies': `/admin/content/case-studies?${params}`,
                clients: `/admin/content/clients?${params}`,
                media: `/admin/content/media?${params}`,
                categories: '/admin/content/categories',
                submissions: `/admin/leads?${params}`,
                redirects: '/admin/content/redirects',
                users: '/admin/content/users',
                settings: '/admin/content/settings'
            }[tab];
            const result = await apiGet(endpoint);
            if (tab === 'settings') {
                setForm(formFromItem(tab, result?.item));
                setItems([]);
            } else {
                setItems(Array.isArray(result?.items) ? result.items : []);
            }
        } catch (loadError) {
            setError(loadError instanceof Error ? loadError.message : 'Unable to load admin content.');
        } finally {
            setLoading(false);
        }
    }, [page, search, statusFilter, tab]);

    useEffect(() => {
        apiGet('/auth/me')
            .then((result) => setRole(result?.user?.role || 'editor'))
            .catch((authError) => setError(authError.message || 'Unable to verify your role.'));
    }, []);

    useEffect(() => {
        setEditingId('');
        setForm({ ...EMPTY_FORM });
        setPage(1);
        loadItems();
    }, [tab, loadItems]);

    function handleChange(event) {
        const { name, value, type, checked } = event.target;
        setForm((current) => {
            const next = { ...current, [name]: type === 'checkbox' ? checked : value };
            if (name === 'title' && !slugLocked && !editingId) next.slug = toSlug(value);
            return next;
        });
        if (name === 'slug') setSlugLocked(true);
    }

    function editItem(item) {
        setEditingId(itemId(item));
        setForm(formFromItem(tab, item));
        setSlugLocked(true);
        setError('');
        setNotice('');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function resetForm() {
        setEditingId('');
        setForm({ ...EMPTY_FORM });
        setSlugLocked(false);
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');
        setNotice('');
        setSaving(true);
        try {
            const splitList = (value) => value.split(',').map((part) => part.trim()).filter(Boolean);
            let payload;
            let endpoint;

            if (tab === 'blogs') {
                payload = {
                    title: form.title,
                    slug: form.slug || undefined,
                    excerpt: form.excerpt,
                    content: form.content,
                    category: form.category || undefined,
                    tags: splitList(form.tags),
                    coverImage: form.coverImage || undefined,
                    featuredImageAlt: form.featuredImageAlt || undefined,
                    ogImage: form.ogImage || undefined,
                    authorName: form.authorName || undefined,
                    status: form.status,
                    scheduledAt: form.scheduledAt ? new Date(form.scheduledAt).toISOString() : undefined,
                    seoTitle: form.seoTitle || undefined,
                    seoDescription: form.seoDescription || undefined,
                    canonicalOverride: form.canonicalOverride || undefined,
                    noindex: Boolean(form.noindex),
                    faqs: safeJson(form.faqs, []),
                    relatedLinks: safeJson(form.relatedLinks, [])
                };
                endpoint = editingId ? `/blogs/${editingId}` : '/blogs';
            } else if (tab === 'case-studies') {
                payload = {
                    title: form.title,
                    slug: form.slug || undefined,
                    summary: form.summary,
                    content: form.content,
                    clientName: form.clientName,
                    industry: form.industry,
                    problem: form.problem,
                    solution: form.solution,
                    techStack: splitList(form.techStack),
                    results: safeJson(form.results, []),
                    duration: form.duration,
                    testimonial: { quote: form.testimonialQuote, name: form.testimonialName, role: form.testimonialRole },
                    gallery: safeJson(form.gallery, []),
                    liveUrl: form.liveUrl || undefined,
                    relatedServices: splitList(form.relatedServices),
                    status: form.status,
                    seoTitle: form.seoTitle || undefined,
                    seoDescription: form.seoDescription || undefined,
                    canonicalOverride: form.canonicalOverride || undefined,
                    noindex: Boolean(form.noindex),
                    ogImage: form.ogImage || undefined
                };
                endpoint = editingId ? `/admin/content/case-studies/${editingId}` : '/admin/content/case-studies';
            } else if (tab === 'clients') {
                payload = {
                    name: form.name,
                    logo: form.logo || undefined,
                    logoAlt: form.logoAlt || undefined,
                    websiteUrl: form.websiteUrl || undefined,
                    industry: form.industry || undefined,
                    description: form.description || undefined,
                    displayOrder: Number(form.displayOrder) || 0,
                    visible: Boolean(form.visible),
                    caseStudy: form.caseStudy || undefined
                };
                endpoint = editingId ? `/admin/content/clients/${editingId}` : '/admin/content/clients';
            } else if (tab === 'categories') {
                payload = { name: form.name, slug: form.slug || undefined, description: form.description || undefined };
                endpoint = '/admin/content/categories';
            } else if (tab === 'redirects') {
                payload = { source: form.source, destination: form.destination, statusCode: Number(form.statusCode), active: Boolean(form.active) };
                endpoint = editingId ? `/admin/content/redirects/${editingId}` : '/admin/content/redirects';
            } else if (tab === 'settings') {
                payload = {
                    defaultTitle: form.defaultTitle.trim() || undefined,
                    defaultDescription: form.defaultDescription.trim() || undefined,
                    contactEmail: form.contactEmail.trim() || undefined,
                    contactPhone: form.contactPhone.trim() || undefined,
                    socialLinks: safeJson(form.socialLinks, {}),
                    gaMeasurementId: form.gaMeasurementId.trim() || undefined,
                    gscVerification: form.gscVerification.trim() || undefined
                };
                endpoint = '/admin/content/settings';
            } else if (tab === 'users') {
                payload = { name: form.name, email: form.email, password: form.password, role: form.role };
                endpoint = '/admin/content/users';
            } else {
                return;
            }

            if (tab === 'settings') {
                await apiPut(endpoint, payload);
            } else if (editingId && ['blogs', 'case-studies', 'clients', 'redirects'].includes(tab)) {
                await apiPut(endpoint, payload);
            } else {
                await apiPost(endpoint, payload);
            }
            setNotice('Changes saved.');
            resetForm();
            await loadItems();
        } catch (saveError) {
            setError(saveError instanceof Error ? saveError.message : 'Unable to save changes.');
        } finally {
            setSaving(false);
        }
    }

    async function deleteItem(item) {
        if (!window.confirm('Delete this item? This cannot be undone.')) return;
        const id = itemId(item);
        const endpoint = {
            blogs: `/blogs/${id}`,
            'case-studies': `/admin/content/case-studies/${id}`,
            clients: `/admin/content/clients/${id}`,
            categories: `/admin/content/categories/${id}`,
            redirects: `/admin/content/redirects/${id}`,
            media: `/admin/content/media/${id}`
        }[tab];
        if (!endpoint) return;
        try {
            await apiDelete(endpoint);
            setNotice('Item deleted.');
            if (editingId === id) resetForm();
            await loadItems();
        } catch (deleteError) {
            setError(deleteError instanceof Error ? deleteError.message : 'Unable to delete item.');
        }
    }

    async function uploadMedia(event) {
        event.preventDefault();
        if (!selectedFile) {
            setError('Select an image file to upload.');
            return;
        }
        setSaving(true);
        setError('');
        try {
            const body = new FormData();
            body.append('file', selectedFile);
            body.append('alt', uploadAlt);
            await apiFetch('/admin/content/media/upload', { method: 'POST', body });
            setSelectedFile(null);
            setUploadAlt('');
            event.currentTarget.reset();
            setNotice('Image uploaded.');
            await loadItems();
        } catch (uploadError) {
            setError(uploadError instanceof Error ? uploadError.message : 'Unable to upload image.');
        } finally {
            setSaving(false);
        }
    }

    async function reorderClient(item, direction) {
        const sorted = [...items].sort((a, b) => a.displayOrder - b.displayOrder);
        const index = sorted.findIndex((entry) => itemId(entry) === itemId(item));
        const target = sorted[index + direction];
        if (!target || role !== 'admin') return;
        try {
            await Promise.all([
                apiPut(`/admin/content/clients/${itemId(item)}`, { displayOrder: target.displayOrder }),
                apiPut(`/admin/content/clients/${itemId(target)}`, { displayOrder: item.displayOrder })
            ]);
            await loadItems();
        } catch (reorderError) {
            setError(reorderError instanceof Error ? reorderError.message : 'Unable to reorder clients.');
        }
    }

    async function changeUserRole(item, nextRole) {
        try {
            await apiPut(`/admin/content/users/${itemId(item)}/role`, { role: nextRole });
            setNotice(`Updated ${item.email} to ${nextRole}.`);
            await loadItems();
        } catch (roleError) {
            setError(roleError instanceof Error ? roleError.message : 'Unable to update user role.');
        }
    }

    const controls = (
        <div className="content-toolbar">
            {['blogs', 'case-studies', 'clients', 'media', 'submissions', 'users'].includes(tab) && (
                <input
                    type="search"
                    aria-label="Search content"
                    placeholder="Search"
                    value={search}
                    onChange={(event) => { setSearch(event.target.value); setPage(1); }}
                />
            )}
            {['blogs', 'case-studies'].includes(tab) && (
                <select aria-label="Filter by status" value={statusFilter} onChange={(event) => { setStatusFilter(event.target.value); setPage(1); }}>
                    <option value="">All statuses</option>
                    <option value="draft">Draft</option>
                    <option value="scheduled">Scheduled</option>
                    <option value="published">Published</option>
                </select>
            )}
        </div>
    );

    function renderEditorFields() {
        if (tab === 'blogs') return <>
            <Field label="Title" name="title" value={form.title} onChange={handleChange} required />
            <Field label="Slug" name="slug" value={form.slug} onChange={handleChange} required />
            <TextArea label="Excerpt" name="excerpt" value={form.excerpt} onChange={handleChange} required maxLength={500} />
            <TextArea label="Markdown content" name="content" value={form.content} onChange={handleChange} rows={16} required />
            <Field label="Category" name="category" value={form.category} onChange={handleChange} />
            <Field label="Tags (comma separated)" name="tags" value={form.tags} onChange={handleChange} />
            <Field label="Author" name="authorName" value={form.authorName} onChange={handleChange} />
            <Field label="Featured image URL" name="coverImage" value={form.coverImage} onChange={handleChange} type="url" />
            <Field label="Featured image alt text" name="featuredImageAlt" value={form.featuredImageAlt} onChange={handleChange} />
            <Field label="Open Graph image URL" name="ogImage" value={form.ogImage} onChange={handleChange} type="url" />
            <label className="content-field" htmlFor="content-status">
                <span>Status</span>
                <select id="content-status" name="status" value={form.status} onChange={handleChange}>
                    <option value="draft">Draft</option>
                    <option value="scheduled">Scheduled</option>
                    <option value="published">Published</option>
                </select>
            </label>
            {form.status === 'scheduled' && <Field label="Publish date" name="scheduledAt" value={form.scheduledAt} onChange={handleChange} type="datetime-local" />}
            <Field label="SEO title (50–60 characters)" name="seoTitle" value={form.seoTitle} onChange={handleChange} maxLength={60} />
            <TextArea label="SEO description (140–160 characters)" name="seoDescription" value={form.seoDescription} onChange={handleChange} rows={3} maxLength={160} />
            <Field label="Canonical override (optional)" name="canonicalOverride" value={form.canonicalOverride} onChange={handleChange} type="url" />
            <TextArea label="FAQ items JSON" name="faqs" value={form.faqs} onChange={handleChange} rows={5} />
            <TextArea label="Related internal links JSON" name="relatedLinks" value={form.relatedLinks} onChange={handleChange} rows={5} />
            <label className="content-checkbox"><input type="checkbox" name="noindex" checked={Boolean(form.noindex)} onChange={handleChange} /> Noindex this post</label>
            <div className="content-preview">
                <h3>Google snippet preview</h3>
                <strong>{form.seoTitle || form.title || 'Page title'}</strong>
                <p>{form.seoDescription || form.excerpt || 'Search description preview.'}</p>
            </div>
            <div className="content-checklist">
                <h3>SEO checklist — {checks.score}/100</h3>
                <ul>{checks.checks.map(([label, passed]) => <li key={label} data-passed={passed}>{passed ? 'Pass' : 'Review'}: {label}</li>)}</ul>
            </div>
            <div className="content-preview">
                <h3>Live content preview</h3>
                <ReactMarkdown skipHtml>{form.content || 'Markdown preview appears here.'}</ReactMarkdown>
            </div>
        </>;

        if (tab === 'case-studies') return <>
            <Field label="Title" name="title" value={form.title} onChange={handleChange} required />
            <Field label="Slug" name="slug" value={form.slug} onChange={handleChange} />
            <TextArea label="Summary" name="summary" value={form.summary} onChange={handleChange} required />
            <Field label="Client name (confirmed only)" name="clientName" value={form.clientName} onChange={handleChange} />
            <Field label="Industry" name="industry" value={form.industry} onChange={handleChange} />
            <TextArea label="Problem" name="problem" value={form.problem} onChange={handleChange} />
            <TextArea label="Solution" name="solution" value={form.solution} onChange={handleChange} />
            <TextArea label="Detailed case study content" name="content" value={form.content} onChange={handleChange} rows={10} />
            <Field label="Technology stack (comma separated)" name="techStack" value={form.techStack} onChange={handleChange} />
            <TextArea label="Results JSON (label/value; verified facts only)" name="results" value={form.results} onChange={handleChange} />
            <Field label="Duration" name="duration" value={form.duration} onChange={handleChange} />
            <TextArea label="Testimonial quote" name="testimonialQuote" value={form.testimonialQuote} onChange={handleChange} />
            <Field label="Testimonial name" name="testimonialName" value={form.testimonialName} onChange={handleChange} />
            <Field label="Testimonial role" name="testimonialRole" value={form.testimonialRole} onChange={handleChange} />
            <TextArea label="Gallery JSON (url/alt)" name="gallery" value={form.gallery} onChange={handleChange} />
            <Field label="Live URL" name="liveUrl" value={form.liveUrl} onChange={handleChange} type="url" />
            <Field label="Related service slugs (comma separated)" name="relatedServices" value={form.relatedServices} onChange={handleChange} />
            <label className="content-field" htmlFor="content-status">
                <span>Status</span>
                <select id="content-status" name="status" value={form.status} onChange={handleChange}>
                    <option value="draft">Draft</option>
                    <option value="scheduled">Scheduled</option>
                    <option value="published">Published</option>
                </select>
            </label>
            <Field label="SEO title" name="seoTitle" value={form.seoTitle} onChange={handleChange} maxLength={60} />
            <TextArea label="SEO description" name="seoDescription" value={form.seoDescription} onChange={handleChange} maxLength={160} />
            <Field label="Canonical override" name="canonicalOverride" value={form.canonicalOverride} onChange={handleChange} type="url" />
            <Field label="Open Graph image URL" name="ogImage" value={form.ogImage} onChange={handleChange} type="url" />
            <label className="content-checkbox"><input type="checkbox" name="noindex" checked={Boolean(form.noindex)} onChange={handleChange} /> Noindex this case study</label>
            <p>Publication requires verified client, problem, solution, and SEO metadata. Do not invent results or testimonials.</p>
            <div className="content-preview">
                <h3>Google snippet preview</h3>
                <strong>{form.seoTitle || form.title || 'Page title'}</strong>
                <p>{form.seoDescription || form.summary || 'Search description preview.'}</p>
            </div>
            <div className="content-checklist">
                <h3>SEO checklist — {checks.score}/100</h3>
                <ul>{checks.checks.map(([label, passed]) => <li key={label} data-passed={passed}>{passed ? 'Pass' : 'Review'}: {label}</li>)}</ul>
            </div>
            <div className="content-preview">
                <h3>Live content preview</h3>
                <ReactMarkdown skipHtml>{form.content || form.solution || 'Case study preview appears here.'}</ReactMarkdown>
            </div>
        </>;

        if (tab === 'clients') return <>
            <Field label="Client name" name="name" value={form.name} onChange={handleChange} required />
            <Field label="Logo URL" name="logo" value={form.logo} onChange={handleChange} type="url" />
            <Field label="Logo alt text" name="logoAlt" value={form.logoAlt} onChange={handleChange} />
            <Field label="Website URL" name="websiteUrl" value={form.websiteUrl} onChange={handleChange} type="url" />
            <Field label="Industry" name="industry" value={form.industry} onChange={handleChange} />
            <TextArea label="Approved description" name="description" value={form.description} onChange={handleChange} />
            <Field label="Display order" name="displayOrder" value={form.displayOrder} onChange={handleChange} type="number" min="0" />
            <Field label="Related case study ID (optional)" name="caseStudy" value={form.caseStudy} onChange={handleChange} />
            <label className="content-checkbox"><input type="checkbox" name="visible" checked={Boolean(form.visible)} onChange={handleChange} /> Show on site</label>
        </>;

        if (tab === 'categories') return <>
            <Field label="Name" name="name" value={form.name} onChange={handleChange} required />
            <Field label="Slug" name="slug" value={form.slug || toSlug(form.name)} onChange={handleChange} />
            <TextArea label="Description" name="description" value={form.description} onChange={handleChange} />
        </>;

        if (tab === 'redirects') return <>
            <Field label="Source path" name="source" value={form.source} onChange={handleChange} required placeholder="/old-page" />
            <Field label="Destination path" name="destination" value={form.destination} onChange={handleChange} required placeholder="/new-page" />
            <Field label="Status code" name="statusCode" value={form.statusCode} onChange={handleChange} type="number" />
            <label className="content-checkbox"><input type="checkbox" name="active" checked={Boolean(form.active)} onChange={handleChange} /> Active</label>
        </>;

        if (tab === 'settings') return <>
            <Field label="Default title (50–60 characters)" name="defaultTitle" value={form.defaultTitle} onChange={handleChange} minLength={50} maxLength={60} />
            <TextArea label="Default description (140–160 characters)" name="defaultDescription" value={form.defaultDescription} onChange={handleChange} minLength={140} maxLength={160} />
            <Field label="Contact email" name="contactEmail" value={form.contactEmail} onChange={handleChange} type="email" />
            <Field label="Contact phone" name="contactPhone" value={form.contactPhone} onChange={handleChange} />
            <TextArea label="Social links JSON" name="socialLinks" value={form.socialLinks} onChange={handleChange} />
            <Field label="GA4 measurement ID" name="gaMeasurementId" value={form.gaMeasurementId} onChange={handleChange} />
            <Field label="Search Console verification token" name="gscVerification" value={form.gscVerification} onChange={handleChange} />
        </>;

        if (tab === 'users') return <>
            <Field label="Name" name="name" value={form.name} onChange={handleChange} required />
            <Field label="Email" name="email" value={form.email} onChange={handleChange} type="email" required />
            <Field label="Temporary password (12+ characters)" name="password" value={form.password} onChange={handleChange} type="password" minLength={12} required />
            <label className="content-field">
                <span>Role</span>
                <select name="role" value={form.role} onChange={handleChange}>
                    <option value="editor">Editor</option>
                    <option value="admin">Admin</option>
                </select>
            </label>
        </>;
        return null;
    }

    return (
        <main className="admin-content-page">
            <div className="admin-content-shell">
                <header className="admin-content-header">
                    <p className="section-eyebrow">Private content workspace</p>
                    <h1>Manage site content</h1>
                    <p>Changes are validated by the server. Published case studies require confirmed client information.</p>
                </header>
                <nav className="admin-content-tabs" aria-label="Content sections">
                    {visibleTabs.map((item) => (
                        <button key={item.id} type="button" aria-pressed={tab === item.id} onClick={() => setTab(item.id)}>
                            {item.label}
                        </button>
                    ))}
                </nav>
                {error && <p className="admin-banner is-error" role="alert">{error}</p>}
                {notice && <p className="admin-banner is-success" role="status">{notice}</p>}
                {controls}
                {!['submissions', 'media'].includes(tab) && (
                    <form className="admin-content-form" onSubmit={handleSubmit}>
                        <h2>{editingId ? 'Edit' : 'Create'} {TABS.find((item) => item.id === tab)?.label.slice(0, -1) || 'settings'}</h2>
                        {renderEditorFields()}
                        <div className="content-form-actions">
                            <button type="submit" className="button-primary" disabled={saving}>
                                {saving ? 'Saving…' : 'Save changes'}
                            </button>
                            {editingId && <button type="button" onClick={resetForm}>Cancel edit</button>}
                        </div>
                    </form>
                )}
                {tab === 'media' && (
                    <form className="admin-content-form" onSubmit={uploadMedia}>
                        <h2>Upload an image</h2>
                        <label className="content-field">
                            <span>Image file (JPEG, PNG, WebP, or AVIF; max 20 MB)</span>
                            <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={(event) => setSelectedFile(event.target.files?.[0] || null)} required />
                        </label>
                        <Field label="Descriptive alt text" name="alt" value={uploadAlt} onChange={(event) => setUploadAlt(event.target.value)} required />
                        <button className="button-primary" type="submit" disabled={saving}>{saving ? 'Uploading…' : 'Upload image'}</button>
                        <p>Image uploads require the Google Cloud Storage settings documented in the server setup guide.</p>
                    </form>
                )}
                <section className="admin-content-list" aria-live="polite">
                    <h2>{TABS.find((item) => item.id === tab)?.label}</h2>
                    {loading ? <p>Loading…</p> : items.length ? items.map((item) => (
                        <article key={itemId(item)} className="admin-content-item">
                            <div>
                                <strong>{item.title || item.name || item.email || item.source || item.filename || item.message || '(untitled)'}</strong>
                                <p>{item.status || item.industry || item.destination || item.url || item.role || item.email || ''}</p>
                            </div>
                            <div className="content-item-actions">
                                {['blogs', 'case-studies', 'clients', 'redirects'].includes(tab) && (
                                    <button type="button" onClick={() => editItem(item)}>Edit</button>
                                )}
                                {tab === 'clients' && role === 'admin' && (
                                    <>
                                        <button type="button" onClick={() => reorderClient(item, -1)} aria-label="Move client up">↑</button>
                                        <button type="button" onClick={() => reorderClient(item, 1)} aria-label="Move client down">↓</button>
                                    </>
                                )}
                                {tab === 'users' && role === 'admin' && item.role !== 'admin' && (
                                    <button type="button" onClick={() => changeUserRole(item, 'admin')}>Make admin</button>
                                )}
                                {tab === 'users' && role === 'admin' && item.role !== 'editor' && (
                                    <button type="button" onClick={() => changeUserRole(item, 'editor')}>Make editor</button>
                                )}
                                {['blogs', 'case-studies', 'clients', 'categories', 'redirects', 'media'].includes(tab) && (
                                    <button type="button" onClick={() => deleteItem(item)}>Delete</button>
                                )}
                            </div>
                        </article>
                    )) : <p>No items found.</p>}
                    {['blogs', 'case-studies', 'clients', 'media', 'submissions'].includes(tab) && (
                        <div className="content-pagination">
                            <button type="button" disabled={page <= 1} onClick={() => setPage((value) => value - 1)}>Previous</button>
                            <span>Page {page}</span>
                            <button type="button" disabled={items.length < 25} onClick={() => setPage((value) => value + 1)}>Next</button>
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}

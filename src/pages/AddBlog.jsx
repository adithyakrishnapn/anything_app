import React, { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { apiDelete, apiGet, apiPost, apiPut } from '../lib/api';
import { getAccessToken } from '../lib/auth';

function AddBlog() {
    const navigate = useNavigate();
    const location = useLocation();
    const { blogId } = useParams();
    const [formState, setFormState] = useState({
        title: '',
        slug: '',
        excerpt: '',
        content: '',
        tags: '',
        coverImage: '',
        status: 'draft',
        seoTitle: '',
        seoDescription: ''
    });
    const [postId, setPostId] = useState(null);
    const [slugLocked, setSlugLocked] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        const checkAuth = async () => {
            if (!getAccessToken()) {
                navigate('/adminlogin', { state: { from: location.pathname }, replace: true });
                return;
            }

            try {
                await apiGet('/auth/me');
            } catch (err) {
                navigate('/adminlogin', { state: { from: location.pathname }, replace: true });
            }
        };

        checkAuth();
    }, [location.pathname, navigate]);

    useEffect(() => {
        const loadExisting = async () => {
            const existingPost = location.state?.post;
            if (existingPost) {
                setPostId(existingPost._id || existingPost.id || null);
                setFormState({
                    title: existingPost.title || '',
                    slug: existingPost.slug || '',
                    excerpt: existingPost.excerpt || '',
                    content: existingPost.content || '',
                    tags: Array.isArray(existingPost.tags) ? existingPost.tags.join(', ') : '',
                    coverImage: existingPost.coverImage || '',
                    status: existingPost.status || 'draft',
                    seoTitle: existingPost.seoTitle || '',
                    seoDescription: existingPost.seoDescription || ''
                });
                setSlugLocked(true);
                return;
            }

            if (!blogId) return;

            try {
                const data = await apiGet(`/blogs/id/${blogId}`);
                const blog = data?.blog || data;
                setPostId(blog?._id || blog?.id || blogId);
                setFormState({
                    title: blog?.title || '',
                    slug: blog?.slug || '',
                    excerpt: blog?.excerpt || '',
                    content: blog?.content || '',
                    tags: Array.isArray(blog?.tags) ? blog.tags.join(', ') : '',
                    coverImage: blog?.coverImage || '',
                    status: blog?.status || 'draft',
                    seoTitle: blog?.seoTitle || '',
                    seoDescription: blog?.seoDescription || ''
                });
                setSlugLocked(true);
            } catch (err) {
                setError(err?.message || 'Unable to load blog post.');
            }
        };

        loadExisting();
    }, [blogId, location.state]);

    const computedSlug = useMemo(() => {
        if (slugLocked || !formState.title) return formState.slug;
        return formState.title
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-');
    }, [formState.title, formState.slug, slugLocked]);

    useEffect(() => {
        if (!slugLocked) {
            setFormState((prev) => ({ ...prev, slug: computedSlug }));
        }
    }, [computedSlug, slugLocked]);

    const handleChange = (event) => {
        const { name, value } = event.target;
        if (name === 'slug') {
            setSlugLocked(true);
        }
        setFormState((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        const payload = {
            title: formState.title,
            slug: formState.slug,
            excerpt: formState.excerpt,
            content: formState.content,
            tags: formState.tags
                .split(',')
                .map((tag) => tag.trim())
                .filter(Boolean),
            coverImage: formState.coverImage || undefined,
            status: formState.status,
            seoTitle: formState.seoTitle || undefined,
            seoDescription: formState.seoDescription || undefined
        };

        try {
            if (postId) {
                await apiPut(`/blogs/${postId}`, payload);
                setSuccess('Post updated successfully.');
            } else {
                await apiPost('/blogs', payload);
                setSuccess('Draft saved successfully.');
            }
            setFormState({
                title: '',
                slug: '',
                excerpt: '',
                content: '',
                tags: '',
                coverImage: '',
                status: 'draft',
                seoTitle: '',
                seoDescription: ''
            });
            setSlugLocked(false);
            setPostId(null);
        } catch (err) {
            setError(err?.message || 'Unable to save the blog post.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!postId) return;
        const confirmed = window.confirm('Delete this blog post? This cannot be undone.');
        if (!confirmed) return;

        setLoading(true);
        setError('');
        setSuccess('');

        try {
            await apiDelete(`/blogs/${postId}`);
            setSuccess('Post deleted successfully.');
            setFormState({
                title: '',
                slug: '',
                excerpt: '',
                content: '',
                tags: '',
                coverImage: '',
                status: 'draft',
                seoTitle: '',
                seoDescription: ''
            });
            setSlugLocked(false);
            setPostId(null);
        } catch (err) {
            setError(err?.message || 'Unable to delete the blog post.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="add-blog section-padding">
            <Helmet>
                <title>Blog Editor | Anything Ventures</title>
                <meta name="robots" content="noindex,nofollow" />
                <meta name="googlebot" content="noindex,nofollow" />
            </Helmet>
            <div className="add-blog-shell">
                <div className="add-blog-header">
                    <p className="add-blog-kicker">Admin Draft</p>
                    <h1 className="add-blog-title">
                        {postId ? 'Edit blog post' : 'Write a new blog post'}
                    </h1>
                    <p className="add-blog-subtitle">
                        {postId
                            ? 'Update the post content, SEO, and publishing status.'
                            : 'Capture ideas, outline the story, and save a draft before publishing.'}
                    </p>
                </div>
                <form className="add-blog-form" onSubmit={handleSubmit}>
                    <label className="add-blog-label" htmlFor="blog-title">
                        Title
                    </label>
                    <input
                        className="add-blog-input"
                        type="text"
                        id="blog-title"
                        name="title"
                        placeholder="How we ship websites in 14 days"
                        value={formState.title}
                        onChange={handleChange}
                        required
                    />
                    <label className="add-blog-label" htmlFor="blog-slug">
                        Slug
                    </label>
                    <input
                        className="add-blog-input"
                        type="text"
                        id="blog-slug"
                        name="slug"
                        placeholder="ship-websites-14-days"
                        value={formState.slug}
                        onChange={handleChange}
                        required
                    />
                    <label className="add-blog-label" htmlFor="blog-excerpt">
                        Excerpt
                    </label>
                    <textarea
                        className="add-blog-textarea"
                        id="blog-excerpt"
                        name="excerpt"
                        placeholder="Write a short summary for the blog preview."
                        rows="4"
                        value={formState.excerpt}
                        onChange={handleChange}
                        required
                    />
                    <label className="add-blog-label" htmlFor="blog-content">
                        Content
                    </label>
                    <p className="add-blog-hint">
                        Supports Markdown: use "##" for headings and "**bold**" for emphasis.
                    </p>
                    <textarea
                        className="add-blog-textarea"
                        id="blog-content"
                        name="content"
                        placeholder="Start writing your post here..."
                        rows="12"
                        value={formState.content}
                        onChange={handleChange}
                        required
                    />
                    <div className="add-blog-preview">
                        <p className="add-blog-preview-title">Live preview</p>
                        <ReactMarkdown className="add-blog-preview-content">
                            {formState.content || 'Start typing to preview your content.'}
                        </ReactMarkdown>
                    </div>
                    <label className="add-blog-label" htmlFor="blog-tags">
                        Tags (comma separated)
                    </label>
                    <input
                        className="add-blog-input"
                        type="text"
                        id="blog-tags"
                        name="tags"
                        placeholder="Conversion, Strategy, Launch"
                        value={formState.tags}
                        onChange={handleChange}
                    />
                    <label className="add-blog-label" htmlFor="blog-cover">
                        Cover image URL (optional)
                    </label>
                    <input
                        className="add-blog-input"
                        type="url"
                        id="blog-cover"
                        name="coverImage"
                        placeholder="https://..."
                        value={formState.coverImage}
                        onChange={handleChange}
                    />
                    <label className="add-blog-label" htmlFor="blog-status">
                        Status
                    </label>
                    <select
                        className="add-blog-input"
                        id="blog-status"
                        name="status"
                        value={formState.status}
                        onChange={handleChange}
                    >
                        <option value="draft">Draft</option>
                        <option value="published">Published</option>
                    </select>
                    <label className="add-blog-label" htmlFor="blog-seo-title">
                        SEO title (optional)
                    </label>
                    <input
                        className="add-blog-input"
                        type="text"
                        id="blog-seo-title"
                        name="seoTitle"
                        placeholder="SEO headline for search results"
                        value={formState.seoTitle}
                        onChange={handleChange}
                    />
                    <label className="add-blog-label" htmlFor="blog-seo-description">
                        SEO description (optional)
                    </label>
                    <textarea
                        className="add-blog-textarea"
                        id="blog-seo-description"
                        name="seoDescription"
                        placeholder="Short meta description for search results."
                        rows="3"
                        value={formState.seoDescription}
                        onChange={handleChange}
                    />
                    {error && <p className="add-blog-error">{error}</p>}
                    {success && <p className="add-blog-success">{success}</p>}
                    <div className="add-blog-actions">
                        <button type="submit" className="add-blog-primary">
                            {loading ? 'Saving...' : postId ? 'Update post' : 'Save draft'}
                        </button>
                        <button type="button" className="add-blog-secondary">
                            Preview
                        </button>
                        {postId && (
                            <button
                                type="button"
                                className="add-blog-secondary add-blog-danger"
                                onClick={handleDelete}
                                disabled={loading}
                            >
                                Delete
                            </button>
                        )}
                    </div>
                </form>
            </div>
        </main>
    );
}

export default AddBlog;

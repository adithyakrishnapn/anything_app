const API_BASE_URL =
    process.env.API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    process.env.VITE_API_BASE_URL;

function getApiUrl(path) {
    if (!API_BASE_URL) {
        throw new Error('Set NEXT_PUBLIC_API_BASE_URL to the Anything server URL.');
    }

    return `${API_BASE_URL.replace(/\/$/, '')}${path}`;
}

async function fetchJson(path) {
    const response = await fetch(getApiUrl(path), {
        next: { revalidate: 60 }
    });

    if (!response.ok) {
        throw new Error(`Blog API request failed with status ${response.status}.`);
    }

    return response.json();
}

export async function getBlogPage(page = 1, limit = 50, category) {
    const query = new URLSearchParams({ page: String(page), limit: String(limit) });
    if (category) query.set('category', category);
    const data = await fetchJson(`/blogs?${query.toString()}`);
    const items = Array.isArray(data?.items)
        ? data.items
        : Array.isArray(data)
          ? data
          : [];

    return {
        items: items
            .filter((blog) => blog.status === 'published' && blog.slug)
            .map((blog) => ({
                _id: blog._id,
                id: blog.id,
                title: blog.title,
                slug: blog.slug,
                excerpt: blog.excerpt,
                category: blog.category,
                status: blog.status,
                publishedAt: blog.publishedAt,
                createdAt: blog.createdAt,
                updatedAt: blog.updatedAt,
                readTime: blog.readingTime || blog.readTime,
                coverImage: blog.coverImage,
                featuredImageAlt: blog.featuredImageAlt,
                authorName: blog.authorName,
                tags: blog.tags || []
            })),
        total: Number(data?.total || items.length),
        limit: Number(data?.limit || limit)
    };
}

export async function getPublishedBlogBySlug(slug) {
    const response = await fetch(getApiUrl(`/blogs/${encodeURIComponent(slug)}`), {
        next: { revalidate: 60 }
    });

    if (response.status === 404) return null;
    if (!response.ok) {
        throw new Error(`Blog API request failed with status ${response.status}.`);
    }

    const data = await response.json();
    const blog = data?.blog || data;

    if (data?.redirect) return { redirectTo: data.redirect };
    return blog?.status === 'published' ? blog : null;
}

export async function getAllPublishedBlogs() {
    const firstPage = await getBlogPage(1, 50);
    const pages = Math.ceil(firstPage.total / 50);

    if (pages <= 1) return firstPage.items;

    const remainingPages = await Promise.all(
        Array.from({ length: pages - 1 }, (_, index) => getBlogPage(index + 2, 50))
    );

    return [...firstPage.items, ...remainingPages.flatMap((page) => page.items)];
}

export async function getPublishedCaseStudies() {
    const data = await fetchJson('/case-studies');
    return Array.isArray(data?.items) ? data.items : [];
}

export async function getPublishedCaseStudy(slug) {
    const response = await fetch(getApiUrl(`/case-studies/${encodeURIComponent(slug)}`), {
        next: { revalidate: 60 }
    });
    if (response.status === 404) return null;
    if (!response.ok) {
        throw new Error(`Case study API request failed with status ${response.status}.`);
    }

    const data = await response.json();
    return data?.redirect ? { redirectTo: data.redirect } : data?.item || null;
}

export async function getPublishedClients() {
    const data = await fetchJson('/clients');
    return Array.isArray(data?.items) ? data.items : [];
}

export async function getBlogCategories() {
    const data = await fetchJson('/blog-categories');
    return Array.isArray(data?.items) ? data.items : [];
}

export async function getPublicSettings() {
    const data = await fetchJson('/settings/public');
    return data?.item || {};
}

export async function getRedirectForPath(path) {
    const query = new URLSearchParams({ path }).toString();
    const data = await fetchJson(`/redirects/resolve?${query}`);
    return data?.destination || null;
}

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

export async function getBlogPage(page = 1, limit = 50) {
    const data = await fetchJson(`/blogs?page=${page}&limit=${limit}`);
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
                readTime: blog.readTime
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

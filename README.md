# Anything Ventures website

The website uses Next.js App Router and server-renders its public pages. Blog listings and published blog articles are fetched from the Anything server on the server and cached for up to 60 seconds, so article content and metadata are present in the initial HTML response.

## Run locally

```sh
npm install
npm run dev
```

Set `NEXT_PUBLIC_API_BASE_URL` to the base URL of the Anything server. The existing `VITE_API_BASE_URL` is also accepted as a migration fallback. EmailJS uses `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`, `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, and `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`; the former `VITE_EMAILJS_*` names remain supported by `next.config.mjs`.

Create a production build with `npm run build`, then serve it with `npm start`. `npm run lint` checks the application.

## SEO and rendering

Route metadata and canonical URLs are defined with Next.js metadata exports. Blog post title, description, canonical URL, structured data, and Markdown article body are rendered on the server. `/sitemap.xml` includes the public routes and published blog posts, while `/robots.txt` excludes admin/editor routes.

The admin dashboard and editor remain interactive client components and use the existing Anything server authentication and API.

## What the Anything server does

The sibling `anythinsServer` project is the website's backend API, not the web page renderer. It stores blog posts and leads in MongoDB, exposes blog/editor and lead-management endpoints, handles admin login and refresh-token cookies, records page-view analytics, and provides sitemap data. Redis is used for API caching when configured; Helmet, CORS, and request rate limits provide HTTP hardening and abuse controls. The Next.js app uses this API for blog content, demo requests, admin operations, and analytics.

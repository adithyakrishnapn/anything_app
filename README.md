# Anything Ventures website

The public website uses Next.js App Router and server-rendered pages. The sibling `anythinsServer` project provides the Express/Mongoose API and MongoDB-backed content administration.

## Local setup

Requirements: Node.js 20.9+, npm, and MongoDB.

1. Configure and start the API using [`../anythinsServer/README.md`](../anythinsServer/README.md).
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_API_BASE_URL` to the API origin, such as `http://localhost:4000`.
3. Install and start the website:

   ```sh
   npm install
   npm run dev
   ```

The local website runs at `http://localhost:3000`. Google Analytics and Search Console verification are optional and configured with `NEXT_PUBLIC_GA_MEASUREMENT_ID` and `NEXT_PUBLIC_GSC_VERIFICATION`.

## Content and admin

- Public routes include `/`, `/services` and its six service detail pages, `/about`, `/contact`, `/blog`, `/case-studies`, `/privacy-policy`, and `/terms`.
- The private content workspace is `/admin/content`; `/adminlogin` is the login page. These routes use `noindex` metadata and are excluded from the sitemap. The robots policy also disallows `/admin`, `/adminlogin`, `/addblog`, and `/api`.
- The contact form sends the lead to the backend, which saves it and sends the EmailJS notification. Configure EmailJS only in the backend environment; the lead remains saved if the notification fails, and the thank-you page shows a warning.
- Admin/editor accounts are provisioned through the backend, not public registration. Use its one-time `create-admin` command for the first admin.
- Seed content is deliberately unpublished and marked as draft. Replace `[ADD REAL DATA]` in the case-study template and legal details before publishing.
- MongoDB models are the schema source; the backend seed script adds the starter categories, three draft posts, and a draft case-study template.

## SEO verification

Run the frontend checks:

```sh
npm run lint
npm run build
npm run start
```

In another terminal, with the site and API reachable, run:

```sh
npm run verify:seo
```

The crawler reads `/sitemap.xml`, checks each listed URL for status, a unique 50–60 character title and 140–160 character description, exactly one H1, an absolute canonical, parseable JSON-LD, and image alt attributes. It also checks robots sitemap/disallow directives and verifies private routes are noindex and absent from the sitemap. To check a deployed preview, set `SEO_BASE_URL` to its origin.

The automated crawler does not measure Lighthouse or Core Web Vitals. Run Lighthouse against the deployed or locally served production build and record the actual scores before release.

## Hosting

Deploy on a host that supports the Next.js server runtime; the sitemap and content routes are dynamic. Configure the API, analytics, and verification environment variables in the hosting provider. Configure canonical host redirects so `anythingventures.in` and HTTP requests reach `https://www.anythingventures.in` without an extra redirect. `next.config.mjs` includes the www/HTTPS and legacy route redirects; confirm the hosting proxy provides `x-forwarded-proto` for HTTPS enforcement.

The frontend API uses a 60-second revalidation interval for database content and public site settings. Set the backend CORS origin to the exact public website origin. Stored content slug redirects are resolved by the Next.js proxy and return the configured 301/302 status.

## Images and performance

Public content images include explicit dimensions and alt text. Admin uploads use Google Cloud Storage; configure the backend GCS variables and a bucket policy that permits public reads for published assets. Do not upload sensitive files. Font loading and third-party analytics are deferred; provide valid GA/GSC IDs only when those services are configured.

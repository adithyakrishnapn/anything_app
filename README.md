# Anything Ventures website

The website is built with Next.js App Router. Public marketing pages are prerendered, while blog listings and articles are rendered on the server from the Anything server API. Published blog content and metadata are included in the initial HTML response.

## Requirements

- Node.js 20.9 or later
- npm
- A reachable instance of the Anything server for blogs, admin features, demo requests, and analytics

## Local development

Create `.env.local` in the project root and configure the API and EmailJS values:

```dotenv
NEXT_PUBLIC_API_BASE_URL=https://your-anything-server.example
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your-emailjs-public-key
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your-emailjs-service-id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your-emailjs-template-id
```

The API base URL should be the server origin; the app adds routes such as `/blogs` and `/leads`. The former `VITE_API_BASE_URL` and `VITE_EMAILJS_*` names remain supported as migration fallbacks. Restart the development server after changing environment variables.

Install dependencies and start the development server:

```sh
npm install
npm run dev
```

The site is available at `http://localhost:3000`.

## Production and deployment

Build and run the production server with:

```sh
npm run build
npm start
```

Configure the API and EmailJS environment variables in the hosting provider before building. Use a host that supports the Next.js server runtime; this app is not a static export because blog routes and the sitemap are generated dynamically. The existing Netlify configuration uses the Next.js runtime integration.

For Vercel, the project framework is declared as Next.js in `vercel.json`. Set the Vercel project Root Directory to the directory containing this `package.json`, and clear any custom Output Directory override in Project Settings so Vercel can use the Next.js server output. Do not set the output directory to `dist`; that is the old Vite build folder.

## Routes and SEO

| Route | Rendering | Purpose |
| --- | --- | --- |
| `/`, `/about`, `/services`, `/templates`, `/book-demo` | Prerendered | Public marketing pages |
| `/blogs` | Server-rendered | Published blog listing |
| `/blogs/[slug]` | Server-rendered | Published article and Markdown body |
| `/admin`, `/adminlogin`, `/addblog` | Interactive | Private dashboard and blog editor |
| `/sitemap.xml`, `/robots.txt` | Dynamic / generated | Search engine discovery and crawl rules |

Page titles, descriptions, Open Graph data, and canonical URLs use Next.js metadata. Article metadata, structured data, and the full Markdown body are generated from the server-fetched published blog. Blog API responses are cached for up to 60 seconds. Admin and editor routes are excluded from indexing.

## Validation

```sh
npm run lint
npm run build
npm audit
```

## What the Anything server does

The sibling `anythinsServer` project is the website's backend API, not its page renderer. It stores blogs and leads in MongoDB, provides blog and lead-management endpoints, handles admin authentication and refresh-token cookies, records page-view analytics, and serves sitemap data. Redis caching is optional. Helmet, CORS, and request rate limits provide HTTP hardening and abuse controls.

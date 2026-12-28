# ByteByShezan

Practical AI guides for small business owners and beginner developers. Built with Next.js (App Router), TypeScript and static export.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local server at http://localhost:3000 |
| `npm run build` | Static site in `out/`, ready for any static host |
| `npm run preview` | Serves the built `out/` folder |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |
| `npm test` | Unit tests for the calculator maths and the message builder. Needs the Node version in `.node-version`. |

## Before you publish

Set `url` in `src/site.config.ts` to your live address: `https://` and your domain, with no path. It is the only place the domain is written. While it is blank, the build still works but prints a warning and leaves out:

- canonical links and `og:url`
- share images
- `sitemap.xml` and `feed.xml`
- WebSite and breadcrumb structured data

Also fill in `whatsapp` and `social` if you want them shown. Empty values are hidden. Write the WhatsApp number with its country code, such as `"+92 300 0000000"`.

Every "Hire me" link opens the page set in `hirePage`.

## Hosting

The site deploys to Cloudflare Workers static assets. `wrangler.jsonc` tells Cloudflare to serve the `out` folder and to use `404.html` for missing pages. No server code runs.

| Cloudflare build setting | Value |
| --- | --- |
| Production branch | `main` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

`.node-version` holds the Node version the site was tested with.

For links within the site, use `Link` from `src/components/link.tsx`, not `next/link`. The file explains why.

### Change to a custom domain

1. Add the domain to your Cloudflare account.
2. In the Worker's settings, open **Domains & Routes** and add it as a custom domain. Wait until the site opens there.
3. Change `url` in `src/site.config.ts` to the new address and push. Canonical links, share images, the sitemap, RSS and `robots.txt` all follow it.
4. Add the redirect below, so old links keep working.
5. Submit the new `sitemap.xml` in Google Search Console.

### Redirect the old address

Do this only once the new domain works, because browsers remember permanent redirects. Cloudflare's Redirect Rules don't cover `workers.dev` addresses, so a small Worker does it instead.

Create `worker.ts` next to `wrangler.jsonc`:

```ts
import { siteUrl } from "./src/site.config";

type Env = { ASSETS: { fetch(request: Request): Promise<Response> } };

const worker = {
  fetch(request: Request, env: Env) {
    const { hostname, pathname, search } = new URL(request.url);
    if (hostname.endsWith(".workers.dev")) {
      return Response.redirect(siteUrl + pathname + search, 301);
    }
    return env.ASSETS.fetch(request);
  },
};

export default worker;
```

Then change `wrangler.jsonc` to:

```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "bytebyshezan",
  "compatibility_date": "2026-12-17",
  "main": "./worker.ts",
  // Keeps the old address switched on, so it can redirect.
  "workers_dev": true,
  "assets": {
    "directory": "./out",
    "not_found_handling": "404-page",
    "binding": "ASSETS",
    "run_worker_first": true
  }
}
```

Push, then open an old guide link and check that it lands on the same guide at the new domain. Keep the Worker's name, because the old address depends on it. Every request now runs the Worker, so it counts towards your plan's Workers request limit. Preview addresses on `workers.dev` will redirect too.

## Pages

| Page | File |
| --- | --- |
| Chatbot cost calculator | `src/app/tools/chatbot-cost-calculator/page.tsx` |
| Projects and case studies | `src/lib/projects.ts` |
| About | `src/app/about/page.tsx` |
| Hire me | `src/app/hire/page.tsx` |
| Contact | `src/app/contact/page.tsx` |
| Privacy Policy | `src/app/privacy/page.tsx` |
| Affiliate Disclosure | `src/app/affiliate-disclosure/page.tsx` |
| 404 | `src/app/not-found.tsx` |

### Homepage

Three full-width moments (white hero, navy calculator, yellow "Have something to build?") sit between quiet sections. The lead guide is the newest one with `featured: true`, and the rest follow as a short list. To give another lead guide a drawing, add it to `src/components/guide-highlights.tsx`. A guide without one still works.

The homepage calculator uses the same formulas as the full one, with the bot's share and the tool price fixed to the example numbers in `src/lib/chatbot-cost.ts`.

### Illustrations

The drawings in `src/components/illustrations/` are SVG components that follow dark mode through the `--art-*` colours in `globals.css`. `src/components/project-visual.tsx` matches them to projects and captions them as illustrations. If you replace one with a real screenshot, change its caption too.

### Tools

The calculator's formulas are in `src/lib/chatbot-cost.ts`, and its example numbers are there too. If you change a formula, update the explanation on the page too.

The message builder on the Hire me page offers the services in `src/lib/services.ts`. Its WhatsApp button appears once `whatsapp` is set in `src/site.config.ts`.

Neither tool stores or sends anything, and the Privacy Policy says so. Update that page before changing this.

### Projects

`src/lib/projects.ts` lists every project. A project gets its own page, link and sitemap entry once its `caseStudy` is filled in. Leave out `about`, `problem` or `decisions` when there is nothing true to say, and the page skips that section. Set `selected: true` on the two projects to show on the homepage and the Hire me page. Don't name a client who hasn't agreed to it.

The header menu is kept short on purpose. Topic links are in the footer and on the All guides page.

Update the Privacy Policy before you add analytics, ads, a newsletter, a form or embedded content, or if you move off Cloudflare. `UPDATE:` comments in the file mark what to change.

Update the Affiliate Disclosure before you publish the first affiliate link. Put "(affiliate link)" beside every such link, as that page promises.

## Search engines and sharing

- **Page tags:** `pageMetadata()` in `src/lib/metadata.ts` writes the title, description, canonical, Open Graph and Twitter tags. Use it for every new page, with a title and description no other page has.
- **Structured data:** `src/lib/structured-data.ts` builds Person (About), WebSite (homepage), BlogPosting (guides), CreativeWork (case studies), WebApplication (calculator) and BreadcrumbList (guides and case studies) from the site config and frontmatter.
- **Share image:** drawn at build time by `src/app/share-image.png/route.site.tsx`.
- **Sitemap and RSS:** guides are added automatically and drafts are left out. Add any other new page to the list in `src/app/sitemap.xml/route.site.ts`.
- **Search page:** marked `noindex`, which covers every `/search/?q=` address. Don't block it in `robots.txt`, or search engines won't see the `noindex`.
- **Google Search Console:** `googleVerification` in `src/site.config.ts` adds the verification tag to the homepage. Keep it there permanently, because removing it can end your Search Console access. A custom domain may need its own code.
- **Icons:** `src/app/icon.svg` is the source. If you change it, export new versions of `favicon.ico` and `apple-icon.png` in `src/app/`, and `icon-192.png` and `icon-512.png` in `public/`.

Files ending in `.site.ts` or `.site.tsx` are built only when `url` is set. `next.config.ts` controls this.

## Add a guide

1. Copy `content/guides/guide-template.md`. The new filename becomes the URL, so use lowercase letters, numbers and hyphens.
2. Fill in the frontmatter and write the guide in Markdown.
3. Preview it with `npm run dev`. Drafts are visible there with a "Draft" label.
4. Set `draft: false` and run `npm run build`.

```md
---
title: "Your title"
description: "One sentence shown in lists and search results."
date: "2026-12-28"
updated: "2026-12-28"
topic: "Build guides"
featured: false
draft: true
---
```

Every field is required. Add an image or diagram on a line of its own, with the file in `public/images/guides/`:

```md
![What the image shows, for people who can't see it](/images/guides/name.png "Optional caption")
```

The build stops if the description or file is missing. Resize photos and screenshots to about 1280px wide first, and remove private details. SVG diagrams are placed inside the page, so draw them with `currentColor` and they will follow dark mode. `public/images/guides/rag-flow.svg` is an example. Use only SVG files you trust, and don't use `id` attributes in them.

The frontmatter fields are:

| Field | Value |
| --- | --- |
| `title`, `description` | Text in quotes |
| `date`, `updated` | A date in quotes, `"YYYY-MM-DD"`. `updated` can't be earlier than `date`. For a new guide, use the same date in both. |
| `topic` | `"AI for business"`, `"Build guides"` or `"AI concepts"` |
| `featured` | `true` makes the guide a candidate for the large lead spot on the homepage. The newest one wins. |
| `draft` | `true` leaves the guide out of the production build, including search and related guides |

If anything is missing or invalid, the build stops and lists every problem by file. Drafts are checked too. The build still works when no guides are published.

The site hides drafts, but the files are still readable by anyone who can see this repository.

The table of contents, heading links, reading time, related guides and syntax highlighting are generated from the Markdown. Raw HTML in Markdown is not sanitised, so only add content you trust.

Two more fields are optional:

| Field | Value |
| --- | --- |
| `inShort` | A list of exactly 3 points in quotes, shown in the "In short" box |
| `calculator` | `true` links the guide to the chatbot cost calculator, and the calculator back to it |

```md
inShort:
  - "First point."
  - "Second point."
  - "Third point."
calculator: true
```

Share links, the author box and previous and next guides are added automatically.

## Topics

Topics live in `src/lib/topics.ts`. Adding one there creates its page and footer link.

## Search

The build writes published guides to `search-index.json`, and the search page looks through it in the browser. A guide matches when it contains every searched word. Common words such as "the" are ignored unless you search for nothing else.

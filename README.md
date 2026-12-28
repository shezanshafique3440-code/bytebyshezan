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

## Before you publish

Fill in `url`, `whatsapp` and `social` in `src/site.config.ts`. Empty values are hidden on the site, and canonical URLs are left out until `url` is set. Write the WhatsApp number with its country code, such as `"+92 300 0000000"`.

Every "Hire me" link opens the page set in `hirePage`.

## Pages

| Page | File |
| --- | --- |
| About, including projects | `src/app/about/page.tsx` |
| Hire me | `src/app/hire/page.tsx` |
| Contact | `src/app/contact/page.tsx` |
| Privacy Policy | `src/app/privacy/page.tsx` |
| Affiliate Disclosure | `src/app/affiliate-disclosure/page.tsx` |
| 404 | `src/app/not-found.tsx` |

Update the Privacy Policy before you add analytics, ads, a newsletter, a form or embedded content, and name your host there once you choose one. `UPDATE:` comments in the file mark what to change.

Update the Affiliate Disclosure before you publish the first affiliate link. Put "(affiliate link)" beside every such link, as that page promises.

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

Every field is required.

| Field | Value |
| --- | --- |
| `title`, `description` | Text in quotes |
| `date`, `updated` | A date in quotes, `"YYYY-MM-DD"`. `updated` can't be earlier than `date`. For a new guide, use the same date in both. |
| `topic` | `"AI for business"`, `"Build guides"` or `"AI concepts"` |
| `featured` | `true` puts the guide first in its topic on the homepage, with a "Featured" label |
| `draft` | `true` leaves the guide out of the production build, including search and related guides |

If anything is missing or invalid, the build stops and lists every problem by file. Drafts are checked too. The build still works when no guides are published.

The site hides drafts, but the files are still readable by anyone who can see this repository.

The table of contents, heading links, reading time, related guides and syntax highlighting are generated from the Markdown. Raw HTML in Markdown is not sanitised, so only add content you trust.

## Topics

Topics live in `src/lib/topics.ts`. Adding one there creates its page, homepage section and menu link.

## Search

The build writes published guides to `search-index.json`, and the search page looks through it in the browser. A guide matches when it contains every searched word. Common words such as "the" are ignored unless you search for nothing else.

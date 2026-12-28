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

Fill in `url` and `social` in `src/site.config.ts`. Empty values are hidden on the site, and canonical URLs are left out until `url` is set.

"Hire me" at the end of each guide opens an email to `email`. When the Hire me page exists, set `hirePage` to its path, such as `/hire/`.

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

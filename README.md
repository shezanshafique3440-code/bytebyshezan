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

Fill in `url`, `email` and `social` in `src/site.config.ts`. Empty values are hidden on the site, and canonical URLs are left out until `url` is set.

## Add a guide

Create `content/guides/your-guide-name.md`. The filename becomes the URL.

```md
---
title: "Your title"
description: "One sentence shown on the homepage and in search results."
date: "2026-12-28"
audience: "business"
---

Your guide in Markdown.
```

`audience` is `business` or `developers`. The build stops with a clear message if a field is missing or wrong. Raw HTML in Markdown is not sanitised, so only add content you trust.

---
title: "Keep your AI API key out of the browser"
description: "Why a key in front-end code is a public key, and how to move the call to your server in Next.js."
date: "2026-12-28"
updated: "2026-12-28"
topic: "Build guides"
featured: false
draft: false
inShort:
  - "Anything your front-end code can read, a visitor can read too, including a key."
  - "Keep the key on your server and let a route handler call the provider."
  - "Protect the route as well, with a spending limit and request limits."
---

Anything your front-end code can read, a visitor can read too. If you call an AI provider straight from the browser, your key is visible in the network tab. Someone can copy it and spend your credit.

The fix is to put your own server in the middle. The browser calls your server, and your server calls the provider.

## Store the key on the server

Add it to `.env.local` in the root of your project:

```bash
AI_API_KEY=your-key-here
```

Don't name it `NEXT_PUBLIC_AI_API_KEY`. Next.js copies variables with that prefix into the JavaScript it sends to browsers.

Check that `.env.local` is listed in `.gitignore` before you commit.

## Add a route handler

Create `app/api/ask/route.ts`. This code only runs on the server:

```ts
import { askModel } from "@/lib/ask-model";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const question = body?.question;

  if (typeof question !== "string" || !question.trim() || question.length > 2000) {
    return Response.json(
      { error: "Send a question of up to 2000 characters." },
      { status: 400 },
    );
  }

  try {
    return Response.json({ answer: await askModel(question) });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Please try again." }, { status: 502 });
  }
}
```

`askModel` is a function you write using your provider's SDK. It reads `process.env.AI_API_KEY` and returns the answer as text.

Route handlers like this need a running server, so they won't work in a site built with `output: "export"`.

## Call it from the page

```ts
const response = await fetch("/api/ask", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ question }),
});
const data = await response.json();
```

Open the network tab and send a question. You should see a request to `/api/ask` and no key.

## Protect the route as well

Your key is now hidden, but anyone can still call your route. Before you launch:

- Set a spending limit in your provider's dashboard, if it offers one.
- Limit how many requests each visitor can make.
- Require sign-in if the feature is only for your users.

If a key has ever been in front-end code or a public repository, revoke it and create a new one. Deleting the line isn't enough, because the old version is still in your Git history.

---
title: "Keep your AI API key out of the browser"
description: "Why a key in front-end code is a public key, and how to move the call to your server in Next.js."
date: "2026-12-28"
updated: "2026-12-29"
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

The examples use Next.js with the App Router and TypeScript. The idea is the same in any framework.

## Why hiding it in the code doesn't work

Splitting the key into pieces, encoding it or minifying the file only slows someone down. The browser has to put the real key together before it can send the request, and at that moment it's in the network tab.

A component marked `"use client"` is sent to the browser, so it can't keep a secret either.

## Store the key on the server

Add it to `.env.local` in the root of your project:

```bash
AI_API_KEY=your-key-here
```

Don't name it `NEXT_PUBLIC_AI_API_KEY`. When you build, Next.js copies variables with that prefix into the JavaScript it sends to browsers. Without the prefix, a variable is only available on the server.

Check that `.env.local` is listed in `.gitignore` before you commit. This command prints the matching rule if the file is ignored, and nothing if it isn't:

```bash
git check-ignore -v .env.local
```

Your live site needs the key too. Add it in your host's settings for environment variables or secrets, not in a file in the repository.

## Write the function that calls the provider

This example uses Anthropic's SDK. Install it with a small package that guards server code:

```bash
npm install @anthropic-ai/sdk server-only
```

Create `lib/ask-model.ts`:

```ts
import "server-only";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.AI_API_KEY });

export async function askModel(question: string): Promise<string> {
  const response = await client.messages.create({
    model: "claude-haiku-5-5",
    max_tokens: 1000,
    messages: [{ role: "user", content: question }],
  });

  return response.content
    .map((block) => (block.type === "text" ? block.text : ""))
    .join("");
}
```

The `server-only` line is a safety net. If a client component ever imports this file by mistake, the build fails instead of sending your server code to visitors.

`max_tokens` limits how long one reply can be, which also limits its cost. To use another provider, change this file and leave the rest alone.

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

It checks the question before spending any money on it. If something goes wrong, the visitor gets a short message and the details stay in your server's log.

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

## Check that the key stayed private

Open the network tab and send a question. You should see a request to `/api/ask` and no key.

Then build the site and search the files that go to browsers. Replace `abc123` with a few characters from the middle of your key:

```bash
npm run build
```

```bash
grep -r "abc123" .next/static
```

No output means it wasn't found there.

## A worked example

This example is made up. Sam builds a recipe helper and tests it with a key in a client component. It works, so Sam commits it and pushes to a public repository.

Later, Sam moves the key to `.env.local`, adds the route handler and pushes again. The current code is clean, but the older commit still shows the key to anyone who looks.

The right order is:

1. Revoke the old key in the provider's dashboard.
2. Create a new key and add it only to `.env.local` and the host's settings.
3. Publish the site with the route handler.
4. Check the provider's usage page for calls Sam didn't make.

Revoking comes first because it's the step that makes the copied key useless.

## If a key has already leaked

If a key has ever been in front-end code or a public repository, revoke it and create a new one. Deleting the line isn't enough, because the old version is still in your Git history.

You can rewrite the history to remove it, but copies can remain in other people's clones and forks. Treat that as tidying up, not as the fix. GitHub's guide to [removing sensitive data](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository) explains the steps and the side effects.

## Protect the route as well

Your key is now hidden, but anyone can still call your route. Before you launch:

- Set a spending limit in your provider's dashboard, if it offers one.
- Limit how many requests each visitor can make.
- Require sign-in if the feature is only for your users.

Keep the count for visitor limits in a shared store, such as a database. A variable in your code is lost when the server restarts, and each copy of your app would keep its own count.

## Common mistakes

- **Adding `NEXT_PUBLIC_` to fix an undefined variable.** The error goes away because you've published the key. Move the code to the server instead.
- **Sending the provider's error to the browser.** It can reveal details about your setup. Log it and send a plain message.
- **Using one key everywhere.** With separate keys for testing and the live site, you can revoke one without breaking the other.

## Checklist

- The key's name doesn't start with `NEXT_PUBLIC_`.
- Git ignores `.env.local`.
- The key is in the host's settings for the live site.
- The file that uses the key imports `server-only`.
- The route checks what visitors send.
- The network tab and `.next/static` don't contain the key.
- There's a spending limit and a limit per visitor.
- Any key that was ever public has been revoked.

To see what you could build behind a route like this, read [RAG explained with a real ecommerce example](/guides/rag-explained-ecommerce-example/).

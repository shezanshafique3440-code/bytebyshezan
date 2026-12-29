---
title: "RAG explained with a real ecommerce example"
description: "How a support chatbot finds answers in a store's own pages, and what it should do when the answer isn't there."
date: "2026-12-28"
updated: "2026-12-28"
topic: "AI concepts"
featured: false
draft: false
inShort:
  - "RAG looks up relevant passages in your own content before the AI answers."
  - "Check the best match first, and send a fixed reply when nothing scores high enough."
  - "It doesn't fix wrong or out-of-date pages, so clean up your content before you build."
calculator: true
---

RAG, short for retrieval-augmented generation, means an AI looks up relevant information before it answers. Instead of relying on what the model learned in training, you search your own content, hand the best matches to the model and ask it to answer from those.

I used this approach to build a support chatbot for an online marketplace. The brief had one strict rule: answer only from the store's own content, and say so when the answer isn't there. This guide follows one customer question through that kind of system.

![Flow diagram. A customer's question goes to a search for the closest passages, then to a score check. If the best match scores high enough, the model writes an answer from the passages and shows its sources. If not, the customer gets a fixed reply and the model isn't called.](/images/guides/rag-flow.svg "One question's path through the chatbot. The score check decides whether the model is called at all.")

## Why a chatbot needs RAG

Suppose a customer asks, "Can I return shoes I've worn once?"

A general AI model has read about thousands of return policies, but it doesn't know yours. It may still give a confident answer that sounds like a typical store. If it promises a refund you don't offer, you have an unhappy customer and an awkward conversation.

You could paste every policy and product into each request. That can work for a small shop with a few pages. With a large catalogue, it becomes slow and expensive, and the useful sentence gets buried among thousands of others.

RAG sends only the parts that matter to this question.

## Step 1: Prepare the store's content

This happens before any customer arrives.

First, collect the content. For a store, that usually means:

- return, delivery and support policies
- product names, descriptions, prices and categories
- help pages and common questions

Next, split long pages into short passages, often called chunks. I split by heading, so the section on worn items stays together and keeps its title. A little overlap between chunks helps when an explanation runs across a boundary.

Then turn each chunk into an embedding. An embedding is a list of numbers that represents meaning. Texts with similar meanings get similar numbers, so "send it back" can match "returns" even though the words are different.

Finally, store the chunks and embeddings in a database. I used Postgres with an extension called pgvector, which let me keep the text, products and embeddings in one place.

## Step 2: Find the right passages

When the question arrives, it becomes an embedding too. The database then looks for the chunks closest to it:

```sql
SELECT content, source_url, 1 - (embedding <=> $1) AS score
FROM chunks
ORDER BY embedding <=> $1
LIMIT 5;
```

Here, `$1` is the embedding of the customer's question. A higher score means a closer match.

Searching by meaning has a weakness: it can miss exact terms such as a model number or brand name. Ordinary keyword search is good at those. I combined the two, which is known as hybrid search.

| Customer types | Search that helps most |
| --- | --- |
| "Can I send this back?" | Meaning |
| A product code | Keywords |
| "Gaming mouse under $30" | Both, plus a price filter |

The last row matters. "Under $30" is a rule, not a meaning. Don't ask the AI to judge it. Pull out the number and filter prices in the database, where the comparison is exact.

## Step 3: Check before you answer

This is the step I would never skip.

A search nearly always returns something, even when nothing is relevant. Ask a shoe store about the weather and it will still find its five closest passages. If you pass those to the model, you are inviting it to guess.

So the code checks the best score first:

```ts
const best = passages[0];

if (!best || best.score < MIN_SCORE) {
  return "I couldn't find that in our store information. Please contact support.";
}

return askModel(question, passages);
```

When nothing scores high enough, the model isn't called at all. The customer gets a fixed reply written by a person. It costs nothing to generate, and it can't invent a policy.

There is no perfect value for `MIN_SCORE`. Set it too low and weak matches slip through. Set it too high and the bot refuses questions it could answer. Collect real questions, including some it should refuse, and adjust the number until both groups behave.

## Step 4: Write the answer

Now the model gets three things: the question, the passages and clear instructions. For example:

```text
Answer the customer using only the passages below.
If they do not contain the answer, say you could not find it.
Do not guess prices, dates or policies.

Passages:
[the return policy section on worn items]

Question:
Can I return shoes I've worn once?
```

If the policy says worn items can't be returned, the bot can say so in a friendly sentence. It should also link to the page it used. In my chatbot, each answer shows its sources underneath, so a customer can check the policy instead of trusting the bot.

You can see this in a [small demo with a made-up shoe store](/demo/support-chatbot/). Ask it something the store can't answer, too.

## What RAG does not fix

**Wrong content.** If your return page is out of date, the bot will repeat the old policy clearly and politely. Clean up your pages before you build anything.

**Stale content.** Prices and stock change. You need a regular job that updates the index. Mine compares each page with its previous version and only processes what changed.

**Every mistake.** A model can still misread a good passage. RAG and a score check reduce made-up answers, but they don't remove them. Keep a clear route to a person for refunds, complaints and anything involving money.

**Live account questions.** "Where is my order?" isn't in a policy page. That needs a secure connection to the order system and a check that the customer is who they say they are.

## Do you need RAG?

RAG is a good fit if you have a lot of written information, customers ask about it in their own words, and wrong answers would cause trouble.

You may not need it if you have ten common questions. A well-written FAQ page is cheaper, faster and easier to keep correct.

To compare the costs, read [How much does an AI chatbot cost for a small business?](/guides/ai-chatbot-cost-small-business/)

## Try it on paper first

You can test the idea before writing any code:

1. Write down 20 questions customers have really asked.
2. For each one, find the exact sentence on your site that answers it.
3. Mark the questions where you can't find one.

Those marked questions are gaps in your content, and no chatbot can fill them for you. Fix them first. Your customers will benefit even if you never build the bot.

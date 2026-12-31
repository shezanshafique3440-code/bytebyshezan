---
title: "Draft customer replies with AI that still sound like you"
description: "Build one reusable prompt from emails you have already sent, then keep a person in charge of the send button."
date: "2026-12-28"
updated: "2026-12-31"
topic: "AI for business"
featured: false
draft: false
inShort:
  - "Give the tool three of your own replies, so it can match your tone and length."
  - "List the facts it may use, and tell it not to guess when they don't cover the question."
  - "Check every draft for facts, promises and tone before you send it."
calculator: true
---

AI tools write polite, generic email by default. To get something closer to your own voice, show the tool how you write and give it the facts it needs.

You will build one prompt that you can reuse for most everyday messages. A person still reads and sends every reply.

## Collect three good replies

Find three emails you were happy with. Choose different situations, such as a simple question, a delay and a complaint. Remove names, order numbers and contact details.

Short, ordinary replies are better examples than your most polished one. You want the tool to copy how you write on a normal day.

If your replies vary a lot, decide which style you want before you start. Mixed examples tend to give you mixed drafts.

## Write down the facts

A reply can have the right tone and still be wrong. Make a short list of what you'd tell a new helper:

- Opening hours and holiday closures
- Delivery areas, times and prices
- Returns and refunds
- What you don't do

Write each one as a full sentence. "Returns 30 days" leaves room for guessing. "Customers can return unused items within 30 days of delivery, and they pay the postage" doesn't.

## Build the prompt

Copy this and replace the parts in square brackets:

```text
You draft replies to customers of [what your business does].

Match the tone and length of these examples:
[paste your three replies]

Use only these facts:
[opening hours, delivery areas, returns policy]

If the facts don't answer the question, say we will check
and reply. Don't guess. Don't offer refunds or discounts.

Customer message:
[paste the message]
```

The facts section matters most. Without it, the tool may fill a gap with something that sounds right and isn't.

## A worked example

Everything in this example is made up: the shop, the customer and the draft. A small shop sells handmade lamps. Its facts section says:

```text
- Delivery takes 3 to 5 working days and costs $7.
- Customers can return unused lamps within 30 days.
  They pay the return postage.
- We replace lamps that arrive broken. We need a photo
  within 7 days of delivery.
```

A customer writes:

> My lamp came this morning and the shade is cracked. It's a present for Saturday! Can you get me a new one by then?

A poor draft might look like this:

> Hi! So sorry to hear about the shade. We'll send a new lamp today and it will be with you by Saturday. No need to return the broken one.

It sounds friendly, but it makes three promises the facts don't support. Nobody said a replacement would go out today, that it would arrive by Saturday, or that the customer could keep the broken lamp. It also forgets to ask for the photo.

After checking the stock, the owner might send this instead:

> Hi, I'm sorry about the shade, especially when it's a present. Please send me a photo and I'll replace the lamp. Delivery takes 3 to 5 working days, so I can't promise Saturday. If that's too late, tell me and we'll work out what to do.

Then fix the cause, not just the draft. Add a line to the prompt:

```text
Never promise a delivery date. Give the usual delivery time
and say if we can't be sure.
```

## Check before you send

Read every draft for three things:

- **Facts.** Are the prices, dates and policies correct?
- **Promises.** Has it agreed to something you wouldn't?
- **Tone.** Would a regular customer notice that you didn't write it?

Check promises most carefully. They are easy to miss, because they can sit in the friendliest sentence.

Write complaints and anything sensitive yourself. That includes injuries, legal threats, bereavement and arguments about money. You can still ask the tool to point out where your own draft is unclear.

## Protect your customers' details

A customer's message can contain a name, address, phone number or order history. Before you paste it, remove whatever the reply doesn't need. "A customer in Leeds ordered two lamps" works as well as a full name and address.

Check the tool's settings too. Look for how long it keeps your chats, and whether it uses them to train its models. Terms can differ between free and paid plans, so read the ones for yours.

If you have a privacy policy, check that it covers sending customer messages to an outside tool. When you aren't sure what the law asks of you, ask someone who knows the rules where you trade.

## Improve the prompt, not just the draft

When you correct the same thing twice, add a line to the prompt. If you keep deleting "I hope this email finds you well", tell the tool not to use it. Save the prompt somewhere you can reach in seconds, or you won't use it on a busy day.

Update the facts whenever a policy or price changes, because an old prompt will keep giving the old answer. A date at the top, such as "Facts checked 1 March", tells you when to look again.

After a while the prompt may grow long and start to contradict itself. Read it from top to bottom and delete rules you no longer need.

## Common mistakes

- **Asking for "a friendly tone".** That means something different to everyone. Three real examples show it better.
- **Pasting your whole website as facts.** Old pages come along too. Give it a short list you've checked.
- **Letting the tool decide exceptions.** Refunds and special treatment are your decisions. Tell it not to offer them.
- **Skipping the check when you're busy.** A rushed day is exactly when a wrong promise can slip out.
- **Sending automatically too soon.** Keep the send button in human hands until you've seen how it fails.

## Checklist

- My three examples are real replies with private details removed.
- My facts are full sentences, and I've checked them today.
- The prompt says what to do when the facts don't cover a question.
- The prompt forbids refunds, discounts and delivery promises.
- I've tested it on five old messages, including a difficult one.
- I know how long the tool keeps what I paste.
- A person reads every reply before it goes out.

If the same few questions make up most of your messages, a chatbot might help. [Work out what one could cost](/guides/ai-chatbot-cost-small-business/) before you decide.

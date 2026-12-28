---
title: "Guide template: copy this file to start a new guide"
description: "One sentence that says what the reader will be able to do. It appears in lists and search results."
date: "2026-12-28"
updated: "2026-12-28"
topic: "AI concepts"
featured: false
draft: true
inShort:
  - "The first thing a busy reader should remember."
  - "The second thing."
  - "The third thing."
---

Open with the problem this guide solves and who it is for. Two or three sentences is enough.

## Use a heading for each step

Second-level headings appear in the table of contents and split the guide into searchable sections. Use **bold** for the words a skimming reader needs, and [links](https://nextjs.org/docs) for sources.

### Break up a long step

Third-level headings are indented in the table of contents.

1. Start each step with a verb.
2. Say what the reader should see when it works.

## Show code

Name the language after the opening backticks to get syntax highlighting:

```ts
// Add up the words in a list of messages.
export function countWords(messages: string[]): number {
  return messages.reduce((total, message) => total + message.trim().split(/\s+/).length, 0);
}
```

## Compare options in a table

Wide tables scroll sideways on small screens.

| Option | Good for | Watch out for | Setup needed |
| --- | --- | --- | --- |
| Chat tool | Trying an idea by hand | Copying and pasting every time | An account |
| No-code automation | Repeating a simple job | Mistakes that nobody checks | Connecting your apps |
| Custom code | Fitting AI into your own product | Ongoing maintenance | A developer and an API key |

## Finish with the next action

Tell the reader what to do now. Then set `draft` to `false` when the guide is ready to publish.

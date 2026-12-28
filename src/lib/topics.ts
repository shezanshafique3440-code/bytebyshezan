/** The value a guide uses in its `topic` field is the topic's name. */
export const topics = [
  {
    slug: "ai-for-business",
    name: "AI for business",
    intro: "Everyday jobs you can hand to AI, and the ones to keep. No code needed.",
  },
  {
    slug: "build-guides",
    name: "Build guides",
    intro: "Add AI features to real apps. You only need some basic JavaScript.",
  },
  {
    slug: "ai-concepts",
    name: "AI concepts",
    intro: "The ideas behind the tools, explained in plain words.",
  },
] as const;

export type Topic = (typeof topics)[number];

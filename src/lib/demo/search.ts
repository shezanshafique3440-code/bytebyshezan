import { createSearch } from "../search/search.ts";
import { type Entry, entries } from "./store.ts";

export const minScore = 0.5;
const maxMatches = 3;

const search = createSearch(entries, {
  words: ({ title, text, alsoCalled }: Entry) => `${title} ${text} ${alsoCalled}`,
  minScore,
});

/** The store entries that cover a question best, at most three. */
export function searchEntries(question: string) {
  const { score, matches } = search(question);
  return {
    score,
    matches: matches.slice(0, maxMatches).map(({ item, score }) => ({ entry: item, score })),
  };
}

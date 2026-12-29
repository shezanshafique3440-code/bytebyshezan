import { createSearch } from "../search/search.ts";
import { toKey } from "../search/words.ts";
import { related } from "./related.ts";
import { type Passage, splitText } from "./split.ts";

export const maxTextLength = 10_000;
/**
 * Set by testing. One word found and one unknown scores about 0.43, which must not pass:
 * "Is there a loyalty card?" isn't answered by a plant's care card. A higher bar refuses
 * more questions that the text does answer.
 */
export const minScore = 0.45;

export function searchText(text: string) {
  const passages = splitText(text);
  const search = createSearch(passages, {
    words: ({ heading, text }: Passage) => `${heading} ${text}`,
    minScore,
    related,
  });
  return {
    passages,
    /** The best passage, or null if none is good enough. */
    ask(question: string): { score: number; best: { passage: Passage; keys: string[] } | null } {
      const { score, matches } = search(question);
      const [top] = matches;
      return { score, best: top ? { passage: top.item, keys: top.keys } : null };
    },
  };
}

/** Cuts text into parts, marking the words that matched the question. */
export function markWords(text: string, keys: string[]): { text: string; marked: boolean }[] {
  return text
    .split(/([\p{L}\p{N}$'’]+)/u)
    .filter(Boolean)
    .map((part) => ({ text: part, marked: keys.includes(toKey(part)) }));
}

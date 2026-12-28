import type { Section } from "./markdown";

export type SearchEntry = {
  slug: string;
  title: string;
  description: string;
  topic: string;
  sections: Section[];
};

export type SearchResult = {
  slug: string;
  title: string;
  topic: string;
  passages: { id: string; heading: string; text: string }[];
};

export const minQueryLength = 2;
const passageLength = 220;
const passagesPerGuide = 3;

const commonWords = new Set(
  "a an and are as at be by can do does for from how i in is it me my of on or should that the this to use was what when where which why will with you your".split(" "),
);

/** The words to look for. Common words are dropped unless there is nothing else. */
export function getSearchWords(query: string): string[] {
  const words = query
    .toLowerCase()
    .replace(/’/g, "'")
    .split(/\s+/)
    .map((word) => word.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ""))
    .filter(Boolean);
  const unique = [...new Set(words)];
  const useful = unique.filter((word) => !commonWords.has(word));
  return useful.length > 0 ? useful : unique;
}

/**
 * Matches any of the words at the start of a word, so "email" finds "emails".
 * Common words and single letters must match whole, or "i" would find "it" and "is".
 */
export function wordPattern(words: string[]): RegExp {
  const alternatives = [...words]
    .sort((a, b) => b.length - a.length)
    .map((word) => {
      const pattern = word
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
        .replace(/'/g, "['’]");
      const whole = word.length === 1 || commonWords.has(word);
      return whole ? `${pattern}(?![\\p{L}\\p{N}])` : pattern;
    });
  return new RegExp(`(?<![\\p{L}\\p{N}])(${alternatives.join("|")})`, "giu");
}

const countWords = (text: string, words: string[]) =>
  words.filter((word) => wordPattern([word]).test(text)).length;

/** The stretch of text that contains the most searched words. */
function getPassage(text: string, words: string[]): string {
  if (text.length <= passageLength) return text;
  const room = passageLength - 50;
  let best = { index: 0, count: 0 };
  for (const { index } of text.matchAll(wordPattern(words))) {
    const count = countWords(text.slice(index, index + room), words);
    if (count > best.count) best = { index, count };
  }
  let start = Math.max(0, best.index - 50);
  if (start > 0) start = text.indexOf(" ", start) + 1;
  // A very long word can push the next space past the match.
  if (start === 0 || start > best.index) start = best.index > 50 ? best.index : 0;
  let end = Math.min(text.length, start + passageLength);
  if (end < text.length) {
    const space = text.lastIndexOf(" ", end);
    if (space > best.index) end = space;
  }
  return `${start > 0 ? "… " : ""}${text.slice(start, end)}${end < text.length ? " …" : ""}`;
}

/** Finds guides containing every word, best match first. */
export function searchGuides(entries: SearchEntry[], query: string): SearchResult[] {
  const words = getSearchWords(query);
  if (words.length === 0) return [];

  return entries
    .flatMap(({ slug, title, description, topic, sections }) => {
      const searchable = sections.map((section) => ({
        ...section,
        // The description is printed above the introduction, so it belongs with it.
        text: section.id ? section.text : `${description} ${section.text}`,
      }));
      const everything = [
        title,
        ...searchable.flatMap(({ heading, text }) => [heading, text]),
      ].join("\n");
      if (countWords(everything, words) < words.length) return [];

      const scored = searchable.map((section) => ({
        ...section,
        found: countWords(`${section.heading}\n${section.text}`, words),
        inHeading: countWords(section.heading, words),
      }));
      const most = Math.max(...scored.map(({ found }) => found));
      const passages = scored
        // When only the title matches, the introduction stands in for a passage.
        .filter(({ found, id }) => (most > 0 ? found === most : id === ""))
        .sort((a, b) => b.inHeading - a.inHeading)
        .slice(0, passagesPerGuide)
        .map(({ id, heading, text }) => ({
          id,
          heading,
          text: getPassage(text, words),
        }));
      const score = countWords(title, words) * 3 + most * 2 + scored[0].found;
      return [{ slug, title, topic, passages, score }];
    })
    .sort((a, b) => b.score - a.score)
    .map(({ slug, title, topic, passages }) => ({ slug, title, topic, passages }));
}

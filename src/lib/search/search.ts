import { findDestination, worldwideWords } from "./places.ts";
import { generic, isLight, isShortNumber, isTypo, toKey, toKeys } from "./words.ts";

/**
 * A small keyword search with typo handling, shared by both demos. It needs no database
 * and no embeddings, which suits a page or two of text.
 */
export type Match<Item> = { item: Item; score: number; /** The keys that matched. */ keys: string[] };

/** How much a related word counts, next to the visitor's own. */
const relatedShare = 0.8;

export function createSearch<Item>(
  items: Item[],
  options: {
    /** The words that can find an item. */
    words: (item: Item) => string;
    /** Below this, the items don't cover enough of the question to answer from. */
    minScore: number;
    /** Other keys that mean the same as this one. */
    related?: (key: string) => string[];
  },
) {
  const { words, minScore, related = () => [] } = options;
  const index = items.map((item) => ({
    item,
    text: words(item),
    keys: new Set(toKeys(words(item))),
  }));
  const vocabulary = new Set(index.flatMap(({ keys }) => [...keys]));
  const known = [...vocabulary, ...generic];

  /**
   * A word in few items says more than one in many. A word in none says the most: it is
   * what the text can't answer. Everyday words say little either way.
   */
  const weigh = (keys: string[]) => {
    const found = index.filter((entry) => keys.some((key) => entry.keys.has(key))).length;
    const weight = Math.log(1 + items.length / (found || 0.5));
    return isLight(keys[0]) ? weight * 0.25 : weight;
  };

  /**
   * Scores run from 0 to 1: how much of the question's meaningful words an item covers.
   * Words the text never uses count against every item. A question about delivery to a
   * country is only answered by an item that covers that country.
   */
  return function search(question: string): { score: number; matches: Match<Item>[] } {
    const destination = findDestination(question);
    const asked = [
      ...new Set(
        toKeys(destination?.rest ?? question)
          .map((key) =>
            known.includes(key) || related(key).some((other) => vocabulary.has(other))
              ? key
              : (known.find((other) => isTypo(key, other)) ?? key),
          )
          .filter((key) => !generic.has(key) && (vocabulary.has(key) || !isShortNumber(key))),
      ),
    ].map((key) => {
      const keys = [key, ...related(key)];
      return { keys, weight: weigh(keys) };
    });
    const total = asked.reduce((sum, { weight }) => sum + weight, 0);
    if (total === 0) return { score: 0, matches: [] };

    const ranked = index
      .filter(({ text }) => !destination || destination.isCovered(text))
      .map(({ item, keys }) => {
        const hits = asked.filter((one) => one.keys.some((key) => keys.has(key)));
        return {
          item,
          // The visitor's own word is a surer sign than another word for the same thing.
          score:
            hits.reduce(
              (sum, { keys: [own], weight }) => sum + (keys.has(own) ? weight : weight * relatedShare),
              0,
            ) / total,
          keys: [
            ...hits.flatMap((one) => one.keys.filter((key) => keys.has(key))),
            ...(destination ? toKeys(question).concat(worldwideWords.map(toKey)) : []),
          ],
        };
      })
      .sort((a, b) => b.score - a.score);
    const score = ranked[0]?.score ?? 0;
    return { score, matches: score < minScore ? [] : ranked.filter((match) => match.score >= score * 0.5) };
  };
}

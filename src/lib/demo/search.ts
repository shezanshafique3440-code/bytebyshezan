import { type Entry, entries } from "./store.ts";

/**
 * A small keyword search with common synonyms and typo handling. It needs no database
 * and no embeddings, which suits 12 entries. A real store would also search by meaning.
 */

/** Below this, the entries don't cover enough of the question to answer from. */
export const minScore = 0.5;
const maxMatches = 3;

const ignored = new Set(
  "a about after all also am an and any are as at be been but by can could did do does doing dont for from get got had has have he hello help her hey hi how i id if im in into is it its ive just know like may me might mine must my need no not of on or our out please she should so some store tell than thank thanks that the their them then there these they this those to too u up us very want was wat we were what whats where which who why will with would yes yesterday today yet you your".split(" "),
);

/** "deliveries" and "delivered" should both meet "delivery". */
function stem(word: string): string {
  let result = word;
  if (result.length > 3) {
    result = result
      .replace(/ies$/, "y")
      .replace(/(ss|sh|ch|x)es$/, "$1")
      .replace(/([^s])s$/, "$1");
  }
  if (result.length > 5) result = result.replace(/(ing|ed)$/, "");
  return result.replace(/(.)\1$/, "$1").replace(/[ey]$/, "");
}

function toWords(text: string): string[] {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/['’]/g, "")
    .split(/[^\p{L}\p{N}$]+/u)
    .filter((word) => word !== "" && !ignored.has(word))
    .map(stem)
    .filter((word) => word.length > 1 || /\d/.test(word));
}

/** Words about asking, not about any one entry. They are dropped, even if misspelled. */
const generic = new Set(["policy", "question", "answer", "rule"].map(stem));

/** "size 13" is about sizes. A long number is a reference, such as an order number. */
const isShortNumber = (word: string) => /^\$?\d{1,3}$/.test(word);

/** True if one typing slip (or two in a long word) separates the words. */
function isTypo(a: string, b: string): boolean {
  const longest = Math.max(a.length, b.length);
  // Short words are too alike: "shoe" and "show" are one letter apart.
  const allowed = longest >= 8 ? 2 : longest >= 5 ? 1 : 0;
  if (allowed === 0 || a[0] !== b[0] || Math.abs(a.length - b.length) > allowed) return false;

  // Edit distance, counting two swapped neighbours as one slip.
  const rows = [Array.from({ length: b.length + 1 }, (_, j) => j)];
  for (let i = 1; i <= a.length; i++) {
    rows[i] = [i];
    for (let j = 1; j <= b.length; j++) {
      rows[i][j] = Math.min(
        rows[i - 1][j] + 1,
        rows[i][j - 1] + 1,
        rows[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
      }
    }
  }
  return rows[a.length][b.length] <= allowed;
}

const index = entries.map((entry) => ({
  entry,
  words: new Set(toWords(`${entry.title} ${entry.text} ${entry.alsoCalled}`)),
}));
const vocabulary = new Set(index.flatMap(({ words }) => [...words]));

/**
 * A word in few entries says more than one in many, such as "shoe". A word in none says
 * the most: it is what the store can't answer.
 */
function weight(word: string): number {
  const found = index.filter(({ words }) => words.has(word)).length;
  return Math.log(1 + entries.length / (found || 0.5));
}

export type Match = { entry: Entry; score: number };

/**
 * Scores run from 0 to 1: how much of the question's meaningful words an entry covers.
 * Words the store never uses count against every entry, so "repair handbags" scores low.
 */
export function searchEntries(question: string): { score: number; matches: Match[] } {
  const known = [...vocabulary, ...generic];
  const words = [
    ...new Set(
      toWords(question)
        .map((word) =>
          known.includes(word) ? word : (known.find((other) => isTypo(word, other)) ?? word),
        )
        .filter((word) => !generic.has(word) && (vocabulary.has(word) || !isShortNumber(word))),
    ),
  ];
  const total = words.reduce((sum, word) => sum + weight(word), 0);
  if (total === 0) return { score: 0, matches: [] };

  const ranked = index
    .map(({ entry, words: entryWords }) => ({
      entry,
      score:
        words.reduce((sum, word) => sum + (entryWords.has(word) ? weight(word) : 0), 0) / total,
    }))
    .sort((a, b) => b.score - a.score);
  const score = ranked[0].score;
  return {
    score,
    matches:
      score < minScore
        ? []
        : ranked.filter((match) => match.score >= score * 0.5).slice(0, maxMatches),
  };
}

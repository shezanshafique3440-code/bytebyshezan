/** Word handling shared by both demos: common words, word endings and typing slips. */

const ignored = new Set(
  "a about after all also am away an and any are as at be been but by can cant could did do does doing dont for from get got had has have he hello help her hey hi how i id if im in into is it its ive just know like many may me might mine must my need no not of on or our out per please she should so some store tell than thank thanks that the their them then there these they this those to too u up us very want was wat we were weve what whats while where which who why will with would yes yesterday today yet you your youre youve".split(" "),
);

/** "deliveries" and "delivered" should both meet "delivery". */
export function stem(word: string): string {
  let result = word;
  if (result.length > 3) {
    result = result
      .replace(/ies$/, "y")
      .replace(/(ss|sh|ch|x)es$/, "$1")
      .replace(/([^s])s$/, "$1");
  }
  if (result.length > 5) result = result.replace(/(ing|ed|ly)$/, "");
  return result.replace(/(.)\1$/, "$1").replace(/[ey]$/, "");
}

/** Words about asking, not about any one subject. They are dropped, even if misspelled. */
export const generic = new Set(["policy", "question", "answer", "rule"].map(stem));

/**
 * Everyday words that fit any subject. They count a little, so "Can I bring my cat?" is
 * mostly about the cat.
 */
const light = new Set(
  "actually already always another anyone anything available best better big bring call come contain different early else ever every feel find give go good happen hear hold information item keep kind late later leave let little look lot make more near new next normal now old one open other people person place possible product provide put quick quickly ready really regular run see sell send service set small someone something soon special start still stop sure take thing think time try turn type until use used usual usually way when without work worry".split(" ").map(stem),
);

export const isLight = (key: string) => light.has(key);

const clean = (word: string) => word.normalize("NFKC").toLowerCase().replace(/['’]/g, "");

/** The form of one word used for matching, or "" for a word that says little. */
export function toKey(word: string): string {
  const plain = clean(word);
  if (plain === "" || ignored.has(plain)) return "";
  const key = stem(plain);
  return key.length > 1 || /\d/.test(key) ? key : "";
}

/** Every price also counts as "$", so a question about cost can find it. */
export const toKeys = (text: string): string[] =>
  clean(text)
    .split(/[^\p{L}\p{N}$£€]+/u)
    .flatMap((word) => (/^[$£€]\d/.test(word) ? [toKey(word), "$"] : [toKey(word)]))
    .filter(Boolean);

/** "size 13" is about sizes. A long number is a reference, such as an order number. */
export const isShortNumber = (key: string) => /^[$£€]?\d{1,3}$/.test(key);

/** True if one typing slip (or two in a long word) separates the words. */
export function isTypo(a: string, b: string): boolean {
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

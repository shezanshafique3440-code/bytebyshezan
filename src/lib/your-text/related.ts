import { stem } from "../search/words.ts";

/**
 * Everyday words that customers and businesses swap, whatever the business sells. Keep
 * it general: a word that only suits one trade doesn't belong here.
 */
const groups = [
  "price cost charge fee rate much pay $ expensive cheap",
  "discount offer deal reduction off",
  "refund money reimburse deposit",
  "return back",
  "cancel cancellation",
  "change alter amend move swap exchange",
  "deliver delivery ship shipping post send dispatch",
  "open opening hours time close closed",
  "when time long soon early days hours weeks",
  "old age years",
  "book booking reserve reservation appointment",
  "phone call ring contact email telephone message",
  "pet animal dog cat",
  "car park parking vehicle drive",
  "child children kid kids son daughter baby",
  "friend guest visitor partner",
  "wash clean washing cleaning care",
  "buy purchase order",
  "expire last valid",
  "download export",
  "address location find directions",
  "pause freeze hold",
  "try trial test sample",
  "lesson class course session",
  "picture photo image",
  "share post publish",
  "fuel petrol diesel gas",
  "food meal eat menu",
  "broken faulty damaged damage",
  "fix repair mend",
  "guarantee warranty guaranteed",
  "late delay delayed",
  "lost lose missing",
  "sign join register signup",
  "start begin",
  "end finish stop",
  "wear dress clothes clothing",
  "sick ill unwell",
  "safe safety secure security",
  "computer laptop",
].map((group) => [...new Set(group.split(" ").map(stem))]);

export function related(key: string): string[] {
  return groups.filter((group) => group.includes(key)).flatMap((group) => group.filter((other) => other !== key));
}

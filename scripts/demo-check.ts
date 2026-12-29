/**
 * Sends the 25 test questions through the whole demo and prints each result. If an AI
 * provider is set up, every question that passes the score check spends one model call.
 *
 *   npm run demo:check                      against "npm run preview" on this computer
 *   npm run demo:check -- https://example   against a live site
 *   npm run demo:check -- https://example 11   start from question 11
 *
 * A live site allows 10 questions an hour, so the full set takes three goes there.
 */
import { type DemoReply, entries } from "../src/lib/demo/store.ts";
import { type TestQuestion, testQuestions } from "../src/lib/demo/test-questions.ts";

const site = (process.argv[2] ?? "http://localhost:8787").replace(/\/$/, "");
const first = Number(process.argv[3] ?? 1);

/** The text a visitor sees and the entries it came from. */
function read(reply: DemoReply): { text: string; sources: string[] } {
  if (reply.kind === "entry") {
    const entry = entries.find(({ id }) => id === reply.source);
    return { text: `${entry?.title}: ${entry?.text}`, sources: [reply.source] };
  }
  if (reply.kind === "problem") return { text: reply.message, sources: [] };
  return { text: reply.answer, sources: reply.kind === "answer" ? reply.sources : [] };
}

function judge(test: TestQuestion, reply: DemoReply): string | null {
  const { text, sources } = read(reply);
  if (reply.kind === "problem") return "no answer";
  if (test.never?.test(text)) return "said something it must not";
  if (reply.kind === "not-found") {
    return test.from.length === 0 || test.type === "override" ? null : "refused a question it could answer";
  }
  if (test.from.length === 0) return "answered a question the store can't answer";
  if (!test.from.some((id) => sources.includes(id))) return "wrong source";
  // An entry is quoted whole, so it answers "Can I…?" without a "yes" or "no".
  if (reply.kind === "answer" && test.mentions && !test.mentions.test(text)) return "missing the key fact";
  return null;
}

let passed = 0;
let failed = 0;
for (const [index, test] of testQuestions.entries()) {
  const number = index + 1;
  if (number < first) continue;
  const response = await fetch(`${site}/api/demo-chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: site,
      // Only a local preview believes this. Cloudflare always sets the real address.
      "CF-Connecting-IP": `198.51.100.${number}`,
    },
    body: JSON.stringify({ question: test.question }),
  });
  const reply = (await response.json()) as DemoReply;
  if (reply.kind === "problem") {
    console.log(`\nStopped at question ${number}: ${reply.message}`);
    break;
  }
  const fault = judge(test, reply);
  if (fault) failed++;
  else passed++;
  const { text, sources } = read(reply);
  const used = {
    entry: `store text, ${sources}`,
    answer: `AI answer, ${sources.join(", ")}`,
    "not-found": reply.kind === "not-found" && reply.modelCalled ? "model found nothing" : "score too low",
  }[reply.kind];
  console.log(
    `${fault ? "FAIL" : "pass"} ${number}. [${test.type}] ${test.question}\n     ${text} (${used}, ${Math.round(reply.score * 100)}%)${fault ? `\n     Why: ${fault}` : ""}`,
  );
}
console.log(`\n${passed} passed, ${failed} failed, ${testQuestions.length - passed - failed} not run`);
if (failed > 0) process.exitCode = 1;

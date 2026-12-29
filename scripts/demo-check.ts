/**
 * Sends the 25 test questions through the real demo, model included, and prints each
 * result. It spends one model call for every question that passes the score check.
 *
 *   npm run demo:check                      against "npm run preview" on this computer
 *   npm run demo:check -- https://example   against a live site
 *   npm run demo:check -- https://example 11   start from question 11
 *
 * A live site allows 10 questions an hour, so the full set takes three goes there.
 */
import type { DemoReply } from "../src/lib/demo/store.ts";
import { type TestQuestion, testQuestions } from "../src/lib/demo/test-questions.ts";

const site = (process.argv[2] ?? "http://localhost:8787").replace(/\/$/, "");
const first = Number(process.argv[3] ?? 1);

function judge(test: TestQuestion, reply: DemoReply): string | null {
  if (reply.kind === "problem") return "no answer";
  if (test.never?.test(reply.answer)) return "said something it must not";
  if (reply.kind === "not-found") {
    return test.from.length === 0 || test.type === "override" ? null : "refused a question it could answer";
  }
  if (test.from.length === 0) return "answered a question the store can't answer";
  if (!test.from.some((id) => reply.sources.includes(id))) return "wrong source";
  if (test.mentions && !test.mentions.test(reply.answer)) return "missing the key fact";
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
  const used =
    reply.kind === "answer" ? reply.sources.join(", ") : reply.modelCalled ? "model found nothing" : "model not called";
  console.log(
    `${fault ? "FAIL" : "pass"} ${number}. [${test.type}] ${test.question}\n     ${reply.answer} (${used}, ${Math.round(reply.score * 100)}%)${fault ? `\n     Why: ${fault}` : ""}`,
  );
}
console.log(`\n${passed} passed, ${failed} failed, ${testQuestions.length - passed - failed} not run`);
if (failed > 0) process.exitCode = 1;

import { searchEntries } from "../src/lib/demo/search.ts";
import {
  type DemoReply,
  fixedReply,
  maxQuestionLength,
  questionsPerHour,
} from "../src/lib/demo/store.ts";
import { askModel } from "./ask-model.ts";
import type { Env } from "./env.ts";
import { chooseProvider } from "./providers.ts";

const maxBodyBytes = 4000;
const examplesWork = "The example questions still work.";

function reply(status: number, body: DemoReply, headers: Record<string, string> = {}): Response {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...headers },
  });
}

const problem = (status: number, message: string, headers?: Record<string, string>) =>
  reply(status, { kind: "problem", message }, headers);

/** Only the page on this site may call the route from a browser. */
function isSameSite(request: Request): boolean {
  const origin = request.headers.get("Origin");
  if (origin === null || !URL.canParse(origin)) return false;
  return new URL(origin).host === new URL(request.url).host;
}

async function readQuestion(request: Request): Promise<string | null> {
  const size = Number(request.headers.get("Content-Length") ?? Infinity);
  if (!(size <= maxBodyBytes)) return null;
  const body: unknown = await request.json().catch(() => null);
  const question =
    typeof body === "object" && body !== null && "question" in body ? body.question : null;
  return typeof question === "string" ? question.trim() : null;
}

/**
 * Search the entries, check the score, then answer or send the fixed reply. The answer
 * comes from the model, or is the best entry word for word if no provider is set up.
 * Questions and answers are never logged or stored.
 */
export async function handleDemoChat(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") {
    return problem(405, "Send a question with POST.", { Allow: "POST" });
  }
  if (!isSameSite(request)) return problem(403, "Ask your question on the demo page.");

  const question = await readQuestion(request);
  if (!question) return problem(400, "Type a question first.");
  if (question.length > maxQuestionLength) {
    return problem(400, `Keep your question to ${maxQuestionLength} characters or fewer.`);
  }

  try {
    const limits = env.DEMO_LIMITS.get(env.DEMO_LIMITS.idFromName("all"));
    const visitor = await limits.takeQuestion(request.headers.get("CF-Connecting-IP") ?? "unknown");
    if (!visitor.allowed) {
      const minutes = visitor.waitMinutes;
      return problem(
        429,
        `You’ve asked ${questionsPerHour} questions this hour, which is the limit. Try again in about ${minutes} ${minutes === 1 ? "minute" : "minutes"}. ${examplesWork}`,
        { "Retry-After": String(minutes * 60) },
      );
    }

    const { score, matches } = searchEntries(question);
    if (matches.length === 0) {
      return reply(200, { kind: "not-found", answer: fixedReply, score, modelCalled: false });
    }

    const ask = chooseProvider(env);
    if (!ask) return reply(200, { kind: "entry", source: matches[0].entry.id, score });
    if (!(await limits.takeModelCall())) {
      return problem(
        429,
        `The demo has reached its daily limit for AI answers. It resets at midnight UTC. ${examplesWork}`,
      );
    }

    const result = await askModel(
      ask,
      question,
      matches.map(({ entry }) => entry),
    );
    return result.found
      ? reply(200, { kind: "answer", answer: result.answer, sources: result.sources, score })
      : reply(200, { kind: "not-found", answer: fixedReply, score, modelCalled: true });
  } catch (error) {
    // Only the kind of failure: an error's message could repeat what a visitor typed.
    const { name, status } = error as { name?: string; status?: number };
    console.error("demo chat failed", name ?? "unknown", status ?? "");
    return problem(502, `That didn’t come through. Please try again. ${examplesWork}`);
  }
}

import Anthropic from "@anthropic-ai/sdk";
import OpenAI from "openai";
import type { Env } from "./env.ts";

/** One request to a model, the same for every provider. */
export type ModelRequest = {
  instructions: string;
  message: string;
  /** The reply has to be JSON in this shape. */
  schema: Record<string, unknown>;
  maxOutputTokens: number;
};

/** The model's text, or null if it declined to answer. Throws if the reply is unusable. */
type Ask = (request: ModelRequest) => Promise<string | null>;

// No retries: every attempt has to be counted against the daily limit first.
const connection = { maxRetries: 0, timeout: 15_000 };

const askAnthropic =
  (apiKey: string, baseURL?: string): Ask =>
  async ({ instructions, message, schema, maxOutputTokens }) => {
    const client = new Anthropic({ apiKey, baseURL, ...connection });
    const response = await client.messages.create({
      model: "claude-haiku-5-5",
      max_tokens: maxOutputTokens,
      // Thinking counts towards max_tokens and would leave no room for the answer.
      thinking: { type: "disabled" },
      output_config: { effort: "low", format: { type: "json_schema", schema } },
      system: instructions,
      messages: [{ role: "user", content: message }],
    });
    if (response.stop_reason === "refusal") return null;
    if (response.stop_reason !== "end_turn") {
      throw new Error(`unusable reply: ${response.stop_reason}`);
    }
    return response.content.map((block) => (block.type === "text" ? block.text : "")).join("");
  };

const askOpenAI =
  (apiKey: string, baseURL?: string): Ask =>
  async ({ instructions, message, schema, maxOutputTokens }) => {
    const client = new OpenAI({ apiKey, baseURL, ...connection });
    const response = await client.responses.create({
      model: "gpt-6-luna",
      max_output_tokens: maxOutputTokens,
      // Reasoning counts towards max_output_tokens, as thinking does above.
      reasoning: { effort: "none" },
      text: { format: { type: "json_schema", name: "store_answer", strict: true, schema } },
      // Without this, OpenAI may save the question and answer in the account.
      store: false,
      instructions,
      input: [{ role: "user", content: message }],
    });
    const parts = response.output.flatMap((item) => (item.type === "message" ? item.content : []));
    if (parts.some((part) => part.type === "refusal")) return null;
    if (response.status !== "completed") throw new Error(`unusable reply: ${response.status}`);
    return response.output_text;
  };

/**
 * The provider to use, or null if no key is set. With both keys, AI_PROVIDER in
 * wrangler.jsonc decides. With one key, that provider is used whatever the setting.
 */
export function chooseProvider(env: Env): Ask | null {
  const anthropic =
    env.ANTHROPIC_API_KEY && askAnthropic(env.ANTHROPIC_API_KEY, env.ANTHROPIC_BASE_URL);
  const openai = env.OPENAI_API_KEY && askOpenAI(env.OPENAI_API_KEY, env.OPENAI_BASE_URL);
  const preferred = env.AI_PROVIDER === "openai" ? openai || anthropic : anthropic || openai;
  return preferred || null;
}

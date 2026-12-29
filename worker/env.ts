import type { DemoLimits } from "./limits.ts";

export type Env = {
  ASSETS: Fetcher;
  DEMO_LIMITS: DurableObjectNamespace<DemoLimits>;
  /** Worker secrets. Both are optional: without one, the demo shows the store's own text. */
  ANTHROPIC_API_KEY?: string;
  OPENAI_API_KEY?: string;
  /** "anthropic" or "openai". Used only when both keys are set. */
  AI_PROVIDER?: string;
  /** Set only on the command line in local tests, to use a stand-in for each API. */
  ANTHROPIC_BASE_URL?: string;
  OPENAI_BASE_URL?: string;
};

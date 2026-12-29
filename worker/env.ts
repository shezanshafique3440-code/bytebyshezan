import type { DemoLimits } from "./limits.ts";

export type Env = {
  ASSETS: Fetcher;
  DEMO_LIMITS: DurableObjectNamespace<DemoLimits>;
  /** A Worker secret. Missing until it is added in Cloudflare. */
  ANTHROPIC_API_KEY?: string;
  /** Set only on the command line in local tests, to use a stand-in for the API. */
  ANTHROPIC_BASE_URL?: string;
};

import { handleDemoChat } from "./demo-chat.ts";
import type { Env } from "./env.ts";

export { DemoLimits } from "./limits.ts";

/**
 * Cloudflare serves every page and file itself. This runs only for /api/ addresses, and
 * for addresses with no file, which get the static 404 page.
 */
const worker: ExportedHandler<Env> = {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/demo-chat") return handleDemoChat(request, env);
    if (pathname.startsWith("/api/")) return new Response("Not found", { status: 404 });
    return env.ASSETS.fetch(request);
  },
};

export default worker;

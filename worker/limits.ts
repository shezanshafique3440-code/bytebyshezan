import { DurableObject } from "cloudflare:workers";
import { modelCallsPerDay, questionsPerHour } from "../src/lib/demo/store.ts";
import type { Env } from "./env.ts";
import { toNetwork } from "./network.ts";

const hour = 60 * 60 * 1000;

/**
 * Counts questions and model calls in one place, so the limits hold across all of
 * Cloudflare's locations. It never sees a question. A visitor is kept only as a salted
 * hash of their IP address, and is deleted within about an hour of their last question.
 */
export class DemoLimits extends DurableObject<Env> {
  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    ctx.storage.sql.exec(`
      CREATE TABLE IF NOT EXISTS questions (visitor TEXT NOT NULL, at INTEGER NOT NULL);
      CREATE INDEX IF NOT EXISTS questions_by_visitor ON questions (visitor, at);
    `);
  }

  /** Counts one question. Returns how many minutes to wait if the visitor has none left. */
  async takeQuestion(ip: string): Promise<{ allowed: boolean; waitMinutes: number }> {
    const visitor = await this.hash(toNetwork(ip));
    if ((await this.ctx.storage.getAlarm()) === null) {
      await this.ctx.storage.setAlarm(Date.now() + hour);
    }
    // Nothing is awaited between counting and adding, so two questions sent at once
    // can't both take the last place.
    const now = Date.now();
    const { sql } = this.ctx.storage;
    const { used, oldest } = sql
      .exec<{ used: number; oldest: number | null }>(
        "SELECT COUNT(*) AS used, MIN(at) AS oldest FROM questions WHERE visitor = ? AND at > ?",
        visitor,
        now - hour,
      )
      .one();
    if (used >= questionsPerHour) {
      return { allowed: false, waitMinutes: Math.ceil(((oldest ?? now) + hour - now) / 60000) };
    }
    sql.exec("INSERT INTO questions (visitor, at) VALUES (?, ?)", visitor, now);
    return { allowed: true, waitMinutes: 0 };
  }

  /** Counts one model call against today's total, in UTC. */
  async takeModelCall(): Promise<boolean> {
    const today = new Date().toISOString().slice(0, 10);
    const saved = await this.ctx.storage.get<{ day: string; calls: number }>("model-calls");
    const calls = saved?.day === today ? saved.calls : 0;
    if (calls >= modelCallsPerDay) return false;
    await this.ctx.storage.put("model-calls", { day: today, calls: calls + 1 });
    return true;
  }

  /** Deletes expired visitors, and the salt once nobody is left to recognise. */
  async alarm(): Promise<void> {
    const { sql } = this.ctx.storage;
    sql.exec("DELETE FROM questions WHERE at <= ?", Date.now() - hour);
    const { oldest } = sql
      .exec<{ oldest: number | null }>("SELECT MIN(at) AS oldest FROM questions")
      .one();
    if (oldest === null) await this.ctx.storage.delete("salt");
    else await this.ctx.storage.setAlarm(oldest + hour);
  }

  private async hash(value: string): Promise<string> {
    let salt = await this.ctx.storage.get<string>("salt");
    if (!salt) {
      salt = crypto.randomUUID();
      await this.ctx.storage.put("salt", salt);
    }
    const bytes = new TextEncoder().encode(salt + value);
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
    return [...digest].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  }
}

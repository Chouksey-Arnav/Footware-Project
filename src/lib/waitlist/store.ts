import "server-only";

import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

import type { WaitlistSignup } from "./schema";

/**
 * Where sign ups go. Pick one by setting environment variables:
 *
 * 1. Supabase: SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY (see supabase/schema.sql)
 * 2. Any webhook: WAITLIST_WEBHOOK_URL (+ optional WAITLIST_WEBHOOK_SECRET)
 * 3. Nothing set, in development: saved to .data/waitlist.jsonl on your machine
 * 4. Nothing set, in production: the form says the waitlist isn't open yet
 *
 * To use something else (Airtable, Resend, a Google Sheet), add one more
 * `WaitlistStore` below. The API route doesn't need to change.
 */

export type StoredSignup = WaitlistSignup & {
  createdAt: string;
  source: string;
};

export interface WaitlistStore {
  readonly kind: "supabase" | "webhook" | "local";
  save(signup: StoredSignup): Promise<void>;
}

export class StoreError extends Error {}

function supabaseStore(url: string, serviceKey: string): WaitlistStore {
  const endpoint = `${url.replace(/\/+$/, "")}/rest/v1/waitlist_signups?on_conflict=email`;
  return {
    kind: "supabase",
    async save(signup) {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          apikey: serviceKey,
          Authorization: `Bearer ${serviceKey}`,
          "Content-Type": "application/json",
          // A repeat sign up is quietly ignored instead of failing, so the
          // form never reveals whether an email is already on the list.
          Prefer: "resolution=ignore-duplicates,return=minimal",
        },
        body: JSON.stringify({
          email: signup.email,
          role: signup.role,
          skills: signup.skills,
          portfolio_url: signup.portfolio || null,
          note: signup.note || null,
          source: signup.source,
        }),
        cache: "no-store",
      });
      if (!res.ok) {
        throw new StoreError(
          `Supabase insert failed with ${res.status}: ${await res.text()}`,
        );
      }
    },
  };
}

function webhookStore(url: string, secret?: string): WaitlistStore {
  return {
    kind: "webhook",
    async save(signup) {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(secret ? { Authorization: `Bearer ${secret}` } : {}),
        },
        body: JSON.stringify({ type: "waitlist.signup", data: signup }),
        cache: "no-store",
      });
      if (!res.ok) {
        throw new StoreError(`Webhook responded with ${res.status}`);
      }
    },
  };
}

function localFileStore(): WaitlistStore {
  const dir = path.join(process.cwd(), ".data");
  const file = path.join(dir, "waitlist.jsonl");
  return {
    kind: "local",
    async save(signup) {
      await mkdir(dir, { recursive: true });
      await appendFile(file, `${JSON.stringify(signup)}\n`, "utf8");
      console.info(
        `[waitlist] Saved locally to .data/waitlist.jsonl (${signup.role}). ` +
          "Set SUPABASE_URL or WAITLIST_WEBHOOK_URL to store sign ups for real.",
      );
    },
  };
}

/** Returns the configured store, or null when production has none. */
export function getWaitlistStore(env = process.env): WaitlistStore | null {
  if (env.SUPABASE_URL && env.SUPABASE_SERVICE_ROLE_KEY) {
    return supabaseStore(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
  }
  if (env.WAITLIST_WEBHOOK_URL) {
    return webhookStore(env.WAITLIST_WEBHOOK_URL, env.WAITLIST_WEBHOOK_SECRET);
  }
  if (env.NODE_ENV !== "production") {
    return localFileStore();
  }
  return null;
}

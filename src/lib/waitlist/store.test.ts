import { describe, expect, it } from "vitest";

import { getWaitlistStore } from "./store";

describe("getWaitlistStore", () => {
  it("prefers Supabase when both keys are set", () => {
    const store = getWaitlistStore({
      NODE_ENV: "production",
      SUPABASE_URL: "https://x.supabase.co",
      SUPABASE_SERVICE_ROLE_KEY: "key",
      WAITLIST_WEBHOOK_URL: "https://hook.example",
    });
    expect(store?.kind).toBe("supabase");
  });

  it("falls back to the webhook", () => {
    const store = getWaitlistStore({
      NODE_ENV: "production",
      WAITLIST_WEBHOOK_URL: "https://hook.example",
    });
    expect(store?.kind).toBe("webhook");
  });

  it("saves locally in development with nothing configured", () => {
    expect(getWaitlistStore({ NODE_ENV: "development" })?.kind).toBe("local");
  });

  it("refuses to pretend in production with nothing configured", () => {
    expect(getWaitlistStore({ NODE_ENV: "production" })).toBeNull();
  });
});

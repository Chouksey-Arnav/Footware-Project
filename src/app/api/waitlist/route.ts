import { RateLimiter } from "@/lib/waitlist/rate-limit";
import {
  toFieldErrors,
  waitlistSchema,
  type WaitlistResponse,
} from "@/lib/waitlist/schema";
import { getWaitlistStore, type StoredSignup } from "@/lib/waitlist/store";

// 5 attempts per address every 10 minutes is plenty for a person and
// annoying for a script.
const limiter = new RateLimiter(5, 10 * 60 * 1000);
const MAX_BODY_BYTES = 8 * 1024;

function json(body: WaitlistResponse, status: number, headers?: HeadersInit) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...headers },
  });
}

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return (
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

/** Rejects cross-site posts. Browsers always send Origin on POST. */
function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true; // curl and server-to-server tests
  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return json(
      { ok: false, error: "forbidden", message: "Cross-site request blocked." },
      403,
    );
  }

  const contentType = request.headers.get("content-type") ?? "";
  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (!contentType.includes("application/json") || declaredLength > MAX_BODY_BYTES) {
    return json(
      { ok: false, error: "bad_request", message: "Unsupported request." },
      400,
    );
  }

  const rate = limiter.check(clientKey(request));
  if (!rate.allowed) {
    return json(
      {
        ok: false,
        error: "rate_limited",
        message:
          "That's a lot of tries in a short time. Please wait a few minutes and try again.",
      },
      429,
      { "Retry-After": String(rate.retryAfterSeconds) },
    );
  }

  let raw: unknown;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) throw new Error("too large");
    raw = JSON.parse(text);
  } catch {
    return json(
      { ok: false, error: "bad_request", message: "We couldn't read that request." },
      400,
    );
  }

  // Honeypot: a field people never see. Bots that fill every input get a
  // normal looking success and nothing is saved.
  if (
    raw &&
    typeof raw === "object" &&
    "website" in raw &&
    typeof (raw as { website: unknown }).website === "string" &&
    (raw as { website: string }).website.trim() !== ""
  ) {
    return json({ ok: true, mode: "stored" }, 200);
  }

  const parsed = waitlistSchema.safeParse(raw);
  if (!parsed.success) {
    return json(
      { ok: false, error: "invalid", fieldErrors: toFieldErrors(parsed.error) },
      400,
    );
  }

  const store = getWaitlistStore();
  if (!store) {
    return json(
      {
        ok: false,
        error: "not_configured",
        message:
          "The waitlist isn't open yet. Please check back soon.",
      },
      503,
    );
  }

  const signup: StoredSignup = {
    ...parsed.data,
    createdAt: new Date().toISOString(),
    source: "website",
  };

  try {
    await store.save(signup);
  } catch (error) {
    console.error("[waitlist] Could not save sign up:", error);
    return json(
      {
        ok: false,
        error: "server_error",
        message:
          "Something went wrong on our side and your sign up wasn't saved. Please try again in a minute.",
      },
      500,
    );
  }

  return json({ ok: true, mode: store.kind === "local" ? "local" : "stored" }, 201);
}

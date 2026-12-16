/**
 * Small helpers for handling untrusted requests in the waitlist API.
 */

export class BodyTooLargeError extends Error {}

/**
 * Reads the request body as text, stopping as soon as it passes `maxBytes`.
 * Unlike `request.text()`, an oversized or chunked body is never fully
 * buffered in memory before being rejected.
 */
export async function readBodyWithLimit(
  request: Request,
  maxBytes: number,
): Promise<string> {
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel().catch(() => {});
      throw new BodyTooLargeError(`Body exceeds ${maxBytes} bytes`);
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(bytes);
}

/**
 * Picks the address used for rate limiting, preferring headers that the
 * hosting platform sets itself.
 *
 * - `x-vercel-forwarded-for` and `x-real-ip` are written by Vercel (and by
 *   most reverse proxies such as Nginx) and can't be set by the caller there.
 * - For `x-forwarded-for`, the rightmost entry is the one added by the proxy
 *   closest to us. The leftmost entries are whatever the caller claimed.
 *
 * If the app is ever exposed with no proxy in front, every header here is
 * caller controlled, so put it behind one (any normal host does this).
 */
export function clientKey(headers: Headers): string {
  const vercel = headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  if (vercel) return vercel;

  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const forwarded = headers
    .get("x-forwarded-for")
    ?.split(",")
    .map((part) => part.trim())
    .filter(Boolean);
  if (forwarded && forwarded.length > 0) return forwarded[forwarded.length - 1];

  return "unknown";
}

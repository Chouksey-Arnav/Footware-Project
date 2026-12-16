import { describe, expect, it } from "vitest";

import { BodyTooLargeError, clientKey, readBodyWithLimit } from "./request";

function streamingRequest(chunks: string[]) {
  const encoder = new TextEncoder();
  let pulled = 0;
  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (pulled < chunks.length) {
        controller.enqueue(encoder.encode(chunks[pulled++]));
      } else {
        controller.close();
      }
    },
  });
  return {
    request: new Request("http://localhost/api", {
      method: "POST",
      body,
      // Required by Node when sending a stream body.
      duplex: "half",
    } as RequestInit),
    pulledCount: () => pulled,
  };
}

describe("readBodyWithLimit", () => {
  it("returns the body when it fits", async () => {
    const { request } = streamingRequest(['{"a":', "1}"]);
    await expect(readBodyWithLimit(request, 100)).resolves.toBe('{"a":1}');
  });

  it("stops reading as soon as the limit is passed", async () => {
    const { request, pulledCount } = streamingRequest([
      "x".repeat(60),
      "x".repeat(60),
      "x".repeat(60),
      "x".repeat(60),
    ]);
    await expect(readBodyWithLimit(request, 100)).rejects.toBeInstanceOf(
      BodyTooLargeError,
    );
    expect(pulledCount()).toBeLessThan(4);
  });

  it("handles an empty body", async () => {
    const request = new Request("http://localhost/api", { method: "POST" });
    await expect(readBodyWithLimit(request, 100)).resolves.toBe("");
  });
});

describe("clientKey", () => {
  it("prefers the platform set headers", () => {
    expect(
      clientKey(
        new Headers({
          "x-vercel-forwarded-for": "1.1.1.1",
          "x-real-ip": "2.2.2.2",
          "x-forwarded-for": "6.6.6.6, 3.3.3.3",
        }),
      ),
    ).toBe("1.1.1.1");
    expect(
      clientKey(new Headers({ "x-real-ip": "2.2.2.2", "x-forwarded-for": "6.6.6.6" })),
    ).toBe("2.2.2.2");
  });

  it("ignores caller supplied entries at the start of x-forwarded-for", () => {
    expect(
      clientKey(new Headers({ "x-forwarded-for": "6.6.6.6, 7.7.7.7, 3.3.3.3" })),
    ).toBe("3.3.3.3");
  });

  it("falls back to a shared bucket", () => {
    expect(clientKey(new Headers())).toBe("unknown");
  });
});

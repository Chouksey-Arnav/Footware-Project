import { describe, expect, it } from "vitest";

import { toFieldErrors, waitlistSchema } from "./schema";

describe("waitlistSchema", () => {
  it("accepts a minimal sign up and normalizes the email", () => {
    const result = waitlistSchema.parse({
      email: "  Someone@Example.COM ",
      role: "user",
    });
    expect(result).toEqual({
      email: "someone@example.com",
      role: "user",
      skills: [],
      portfolio: "",
      note: "",
    });
  });

  it("rejects a missing or malformed email with a readable message", () => {
    const empty = waitlistSchema.safeParse({ email: "", role: "user" });
    expect(empty.success).toBe(false);
    if (!empty.success) {
      expect(toFieldErrors(empty.error).email).toBe("Enter your email address.");
    }

    const bad = waitlistSchema.safeParse({ email: "not-an-email", role: "user" });
    expect(bad.success).toBe(false);
    if (!bad.success) {
      expect(toFieldErrors(bad.error).email).toMatch(/name@example\.com/);
    }
  });

  it("requires a role", () => {
    const result = waitlistSchema.safeParse({ email: "a@b.co", role: "" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(toFieldErrors(result.error).role).toBe(
        "Choose the option that describes you best.",
      );
    }
  });

  it("asks builders for at least one skill", () => {
    const result = waitlistSchema.safeParse({ email: "a@b.co", role: "builder" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(Object.keys(toFieldErrors(result.error))).toEqual(["skills"]);
    }
  });

  it("drops builder only fields for everyone else", () => {
    const result = waitlistSchema.parse({
      email: "a@b.co",
      role: "supporter",
      skills: ["cad"],
      portfolio: "https://example.com",
    });
    expect(result.skills).toEqual([]);
    expect(result.portfolio).toBe("");
  });

  it("only accepts http and https portfolio links", () => {
    const base = { email: "a@b.co", role: "builder", skills: ["cad"] };
    expect(
      waitlistSchema.safeParse({ ...base, portfolio: "https://github.com/me" }).success,
    ).toBe(true);
    expect(
      waitlistSchema.safeParse({ ...base, portfolio: "javascript:alert(1)" }).success,
    ).toBe(false);
    expect(waitlistSchema.safeParse({ ...base, portfolio: "github.com/me" }).success).toBe(
      false,
    );
  });

  it("caps the note length", () => {
    const result = waitlistSchema.safeParse({
      email: "a@b.co",
      role: "user",
      note: "x".repeat(501),
    });
    expect(result.success).toBe(false);
  });

  it("orders field errors the same way the form does", () => {
    const result = waitlistSchema.safeParse({ note: "x".repeat(600), email: "nope" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(Object.keys(toFieldErrors(result.error))).toEqual(["email", "role", "note"]);
    }
  });
});

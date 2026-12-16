import { z } from "zod";

/**
 * One schema shared by the browser (instant feedback) and the API route
 * (the real check). Never trust the browser copy on its own.
 */

export const ROLES = ["user", "caregiver", "builder", "supporter"] as const;
export type Role = (typeof ROLES)[number];

export const SKILLS = [
  "cad",
  "electronics",
  "firmware",
  "design",
  "other",
] as const;
export type Skill = (typeof SKILLS)[number];

export const NOTE_MAX = 500;
export const PORTFOLIO_MAX = 300;

export const roleOptions: ReadonlyArray<{
  value: Role;
  label: string;
  hint: string;
}> = [
  {
    value: "user",
    label: "I'd use it myself",
    hint: "I'm blind, have low vision, or have limited mobility.",
  },
  {
    value: "caregiver",
    label: "I support someone who might",
    hint: "Family member, caregiver, teacher, or organization.",
  },
  {
    value: "builder",
    label: "I want to help build it",
    hint: "CAD, electronics, firmware, design, or outreach.",
  },
  {
    value: "supporter",
    label: "I just want to follow along",
    hint: "Occasional updates when there's real news.",
  },
];

export const skillOptions: ReadonlyArray<{ value: Skill; label: string }> = [
  { value: "cad", label: "CAD and mechanical design" },
  { value: "electronics", label: "Electronics and circuits" },
  { value: "firmware", label: "Firmware and code" },
  { value: "design", label: "Product or industrial design" },
  { value: "other", label: "Something else (tell us in the note)" },
];

const httpUrl = z
  .string()
  .trim()
  .max(PORTFOLIO_MAX, "Keep the link under 300 characters.")
  .refine((value) => {
    if (value === "") return true;
    try {
      const url = new URL(value);
      return url.protocol === "https:" || url.protocol === "http:";
    } catch {
      return false;
    }
  }, "Enter a full link that starts with https://, or leave it blank.");

export const waitlistSchema = z
  .object({
    email: z
      .string({ error: "Enter your email address." })
      .trim()
      .toLowerCase()
      .min(1, "Enter your email address.")
      .max(254, "That email address is too long.")
      .pipe(
        z.email({
          error: "Enter an email address like name@example.com.",
        }),
      ),
    role: z.enum(ROLES, { error: "Choose the option that describes you best." }),
    skills: z.array(z.enum(SKILLS)).max(SKILLS.length).default([]),
    portfolio: httpUrl.default(""),
    note: z
      .string()
      .trim()
      .max(NOTE_MAX, `Keep your note under ${NOTE_MAX} characters.`)
      .default(""),
  })
  .superRefine((data, ctx) => {
    if (data.role === "builder" && data.skills.length === 0) {
      ctx.addIssue({
        code: "custom",
        path: ["skills"],
        message: "Pick at least one area you'd like to work on.",
      });
    }
  })
  .transform((data) =>
    // Builder-only fields are dropped for everyone else, so we never store
    // data we didn't ask for.
    data.role === "builder"
      ? data
      : { ...data, skills: [] as Skill[], portfolio: "" },
  );

export type WaitlistInput = z.input<typeof waitlistSchema>;
export type WaitlistSignup = z.output<typeof waitlistSchema>;

export type FieldName = "email" | "role" | "skills" | "portfolio" | "note";
export type FieldErrors = Partial<Record<FieldName, string>>;

/** Flattens Zod issues to one message per field, in form order. */
export function toFieldErrors(error: z.ZodError): FieldErrors {
  const order: FieldName[] = ["email", "role", "skills", "portfolio", "note"];
  const errors: FieldErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0];
    if (typeof field === "string" && (order as string[]).includes(field)) {
      const name = field as FieldName;
      errors[name] ??= issue.message;
    }
  }
  return Object.fromEntries(
    order.filter((name) => errors[name]).map((name) => [name, errors[name]]),
  ) as FieldErrors;
}

/** What the API sends back. */
export type WaitlistResponse =
  | { ok: true; mode: "stored" | "local" }
  | { ok: false; error: "invalid"; fieldErrors: FieldErrors }
  | {
      ok: false;
      error:
        | "rate_limited"
        | "not_configured"
        | "bad_request"
        | "forbidden"
        | "server_error";
      message: string;
    };

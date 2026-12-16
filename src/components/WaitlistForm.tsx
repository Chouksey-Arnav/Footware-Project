"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";

import { AlertIcon, CheckIcon } from "@/components/icons";
import { SELECT_ROLE_EVENT, type SelectRoleDetail } from "@/lib/waitlist/events";
import {
  NOTE_MAX,
  PORTFOLIO_MAX,
  ROLES,
  roleOptions,
  skillOptions,
  toFieldErrors,
  waitlistSchema,
  type FieldErrors,
  type FieldName,
  type Role,
  type Skill,
  type WaitlistResponse,
} from "@/lib/waitlist/schema";

type Status = "idle" | "submitting" | "success";

const FIELD_IDS: Record<FieldName, string> = {
  email: "waitlist-email",
  role: "waitlist-role-user",
  skills: "waitlist-skill-cad",
  portfolio: "waitlist-portfolio",
  note: "waitlist-note",
};

const NOTE_HINTS: Record<Role | "none", string> = {
  none: "Questions, ideas, or anything you'd like us to know.",
  user: "What would make a shoe like this useful to you? Anything about how you get around that we should design for?",
  caregiver: "Who might use it, and what matters most to them?",
  builder: "What have you built before? Still learning is fine: tell us what you want to learn.",
  supporter: "Anything you'd like to hear about from us?",
};

const SUCCESS_COPY: Record<Role, string> = {
  user: "Thank you. We'll send updates as the prototype takes shape, and we may ask for your input on the design. People who would wear Waysole should help shape it.",
  caregiver: "Thank you. We'll keep you posted as the prototype takes shape, and we'd value your perspective along the way.",
  builder: "Thanks for raising your hand. We'll email you soon to set up a quick 10 minute chat about where you'd fit on the team.",
  supporter: "Thanks for following along. We'll only email you when there's real news.",
};

const isRole = (value: string | null): value is Role =>
  value !== null && (ROLES as readonly string[]).includes(value);

const fieldClass = (invalid: boolean) =>
  `block w-full rounded-xl border-2 bg-raised px-4 py-3 text-base text-fg placeholder:text-subtle transition-colors focus:border-fg ${
    invalid ? "border-danger" : "border-line-strong hover:border-muted"
  }`;

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-start gap-2 font-semibold text-danger">
      <AlertIcon className="mt-0.5 size-5 shrink-0" />
      <span>
        <span className="sr-only">Error: </span>
        {message}
      </span>
    </p>
  );
}

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role | "">("");
  const [skills, setSkills] = useState<Skill[]>([]);
  const [portfolio, setPortfolio] = useState("");
  const [note, setNote] = useState("");

  const [errors, setErrors] = useState<FieldErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [savedLocally, setSavedLocally] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [copied, setCopied] = useState<"idle" | "copied" | "failed">("idle");

  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const roleRadios = useRef<Partial<Record<Role, HTMLInputElement | null>>>({});

  const values = { email, role, skills, portfolio, note };

  const validate = (next = values): FieldErrors => {
    const result = waitlistSchema.safeParse(next);
    return result.success ? {} : toFieldErrors(result.error);
  };

  // After the first submit, errors update as people fix them, instead of
  // waiting for another submit.
  const revalidate = (patch: Partial<typeof values>) => {
    if (attempted) setErrors(validate({ ...values, ...patch }));
  };

  const chooseRole = (next: Role) => {
    const wasBuilder = role === "builder";
    setRole(next);
    revalidate({ role: next });
    if (next === "builder" && !wasBuilder) {
      setAnnouncement("Two more questions for builders appeared below.");
    }
  };

  /** Selects a role from a "join" link or the ?role= query, then focuses the form. */
  const selectRoleAndFocus = useCallback((preset?: Role) => {
    if (preset) roleRadios.current[preset]?.click();
    const section = document.getElementById("join");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    document.getElementById(FIELD_IDS.email)?.focus({ preventScroll: true });
    history.replaceState(null, "", preset ? `?role=${preset}#join` : "#join");
  }, []);

  useEffect(() => {
    const onSelect = (event: Event) => {
      const detail = (event as CustomEvent<SelectRoleDetail | undefined>).detail;
      selectRoleAndFocus(detail?.role);
    };
    window.addEventListener(SELECT_ROLE_EVENT, onSelect);

    // Shareable links like /?role=builder#join arrive with the role picked.
    const fromQuery = new URLSearchParams(window.location.search).get("role");
    if (isRole(fromQuery)) roleRadios.current[fromQuery]?.click();

    return () => window.removeEventListener(SELECT_ROLE_EVENT, onSelect);
  }, [selectRoleAndFocus]);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const focusField = (name: FieldName) => {
    const el = document.getElementById(FIELD_IDS[name]);
    el?.focus();
    el?.scrollIntoView({ block: "center" });
  };

  const showErrors = (next: FieldErrors) => {
    setErrors(next);
    // Wait for the summary to render, then move focus to it so the problem
    // is announced and the links to each field are one Tab away.
    requestAnimationFrame(() => summaryRef.current?.focus());
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    setAttempted(true);
    setServerError("");

    const clientErrors = validate();
    if (Object.keys(clientErrors).length > 0) {
      showErrors(clientErrors);
      return;
    }
    setErrors({});
    setStatus("submitting");
    setAnnouncement("Sending your sign up.");

    const honeypot =
      (formRef.current?.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypot }),
      });
      const data = (await res.json().catch(() => null)) as WaitlistResponse | null;

      if (data?.ok) {
        setSavedLocally(data.mode === "local");
        setStatus("success");
        setAnnouncement("");
        return;
      }

      setStatus("idle");
      setAnnouncement("");
      if (data && data.error === "invalid") {
        showErrors(data.fieldErrors);
      } else {
        setServerError(
          data?.message ??
            "Something went wrong and your sign up wasn't saved. Please try again.",
        );
      }
    } catch {
      setStatus("idle");
      setAnnouncement("");
      setServerError(
        "We couldn't reach the server. Check your connection and try again.",
      );
    }
  };

  const copyBuilderLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?role=builder#join`;
    try {
      await navigator.clipboard.writeText(link);
      setCopied("copied");
      setAnnouncement("Builder link copied.");
    } catch {
      setCopied("failed");
    }
  };

  const errorList = (Object.entries(errors) as [FieldName, string][]).filter(
    ([, message]) => Boolean(message),
  );

  if (status === "success") {
    return (
      <div className="rounded-3xl bg-raised p-7 shadow-[0_1px_2px_rgb(0_0_0/0.05),0_16px_48px_-20px_rgb(0_0_0/0.2)] ring-1 ring-line sm:p-10">
        <CheckIcon className="size-10 text-success" />
        <h3
          ref={successRef}
          tabIndex={-1}
          className="mt-5 font-serif text-[2.25rem] leading-tight font-normal tracking-[-0.02em]"
        >
          You&apos;re on the list.
        </h3>
        <p className="mt-3 text-lg text-muted">
          {role ? SUCCESS_COPY[role] : SUCCESS_COPY.supporter}
        </p>

        {savedLocally ? (
          <p className="mt-6 rounded-xl border border-line bg-card p-4 font-mono text-sm text-muted">
            Dev mode: no database is connected, so this sign up was saved to{" "}
            <code className="text-fg">.data/waitlist.jsonl</code> on this
            machine. The README explains how to connect Supabase or a webhook.
          </p>
        ) : null}

        <div className="mt-8 border-t border-line pt-7">
          <p className="font-semibold">
            Know someone who can CAD, design circuits, or write firmware?
          </p>
          <p className="mt-1 text-muted">
            Send them the builder link. It opens this form with
            &ldquo;I want to help build it&rdquo; already picked.
          </p>
          <button
            type="button"
            onClick={copyBuilderLink}
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-line-strong px-5 font-semibold transition-colors hover:border-fg"
          >
            {copied === "copied" ? (
              <>
                <CheckIcon className="size-5 text-success" /> Copied
              </>
            ) : (
              "Copy the builder link"
            )}
          </button>
          {copied === "failed" ? (
            <p className="mt-3 text-muted">
              Copying didn&apos;t work in this browser. Here&apos;s the link:{" "}
              <span className="font-mono break-all text-fg">
                {`${window.location.origin}/?role=builder#join`}
              </span>
            </p>
          ) : null}
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          {announcement}
        </p>
      </div>
    );
  }

  const noteHintId = "waitlist-note-hint";
  const noteCountId = "waitlist-note-count";
  const submitting = status === "submitting";

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      aria-labelledby="join-heading"
      className="rounded-3xl bg-raised p-6 shadow-[0_1px_2px_rgb(0_0_0/0.05),0_16px_48px_-20px_rgb(0_0_0/0.2)] ring-1 ring-line sm:p-9"
    >
      {errorList.length > 0 ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          aria-labelledby="waitlist-error-summary-title"
          className="mb-8 rounded-2xl border-2 border-danger bg-raised p-5"
        >
          <h3
            id="waitlist-error-summary-title"
            className="flex items-center gap-2 text-lg font-bold text-danger"
          >
            <AlertIcon className="size-6" />
            {errorList.length === 1
              ? "There's 1 thing to fix"
              : `There are ${errorList.length} things to fix`}
          </h3>
          <ul className="mt-3 space-y-1.5">
            {errorList.map(([name, message]) => (
              <li key={name}>
                <a
                  href={`#${FIELD_IDS[name]}`}
                  onClick={(e) => {
                    e.preventDefault();
                    focusField(name);
                  }}
                  className="font-semibold text-danger underline decoration-2"
                >
                  {message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <p className="mb-7 text-muted">
        Fields marked <span className="font-semibold text-fg">optional</span>{" "}
        can be skipped. Everything else is required.
      </p>

      {/* Email */}
      <div>
        <label htmlFor={FIELD_IDS.email} className="block text-lg font-bold">
          Email address
        </label>
        <input
          id={FIELD_IDS.email}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          required
          maxLength={254}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            revalidate({ email: e.target.value });
          }}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "waitlist-email-error" : undefined}
          className={`mt-2 ${fieldClass(Boolean(errors.email))}`}
        />
        <FieldError id="waitlist-email-error" message={errors.email} />
      </div>

      {/* Role */}
      <fieldset
        className="mt-8"
        aria-describedby={errors.role ? "waitlist-role-error" : undefined}
      >
        <legend className="text-lg font-bold">Which describes you best?</legend>
        <FieldError id="waitlist-role-error" message={errors.role} />
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {roleOptions.map((option) => {
            const id = `waitlist-role-${option.value}`;
            return (
              <label
                key={option.value}
                htmlFor={id}
                className={`flex cursor-pointer gap-3 rounded-xl border-2 bg-raised p-4 transition-colors has-[:checked]:border-fg has-[:checked]:bg-card ${
                  errors.role ? "border-danger" : "border-line-strong hover:border-muted"
                }`}
              >
                <input
                  ref={(el) => {
                    roleRadios.current[option.value] = el;
                  }}
                  id={id}
                  type="radio"
                  name="role"
                  value={option.value}
                  checked={role === option.value}
                  onChange={() => chooseRole(option.value)}
                  aria-describedby={`${id}-hint`}
                  className="mt-1 size-5 shrink-0 accent-fg"
                />
                <span>
                  <span className="block font-semibold">{option.label}</span>
                  <span id={`${id}-hint`} className="mt-0.5 block text-[0.95rem] text-muted">
                    {option.hint}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Builder only */}
      {role === "builder" ? (
        <div className="mt-8 space-y-8 rounded-2xl bg-card p-5 sm:p-6">
          <fieldset aria-describedby={errors.skills ? "waitlist-skills-error" : "waitlist-skills-hint"}>
            <legend className="text-lg font-bold">What would you like to work on?</legend>
            <p id="waitlist-skills-hint" className="mt-1 text-muted">
              Pick all that apply.
            </p>
            <FieldError id="waitlist-skills-error" message={errors.skills} />
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {skillOptions.map((option) => {
                const id = `waitlist-skill-${option.value}`;
                const checked = skills.includes(option.value);
                return (
                  <label
                    key={option.value}
                    htmlFor={id}
                    className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-line-strong bg-raised px-4 py-3 transition-colors hover:border-muted has-[:checked]:border-fg"
                  >
                    <input
                      id={id}
                      type="checkbox"
                      name="skills"
                      value={option.value}
                      checked={checked}
                      onChange={() => {
                        const next = checked
                          ? skills.filter((s) => s !== option.value)
                          : [...skills, option.value];
                        setSkills(next);
                        revalidate({ skills: next });
                      }}
                      className="size-5 shrink-0 accent-fg"
                    />
                    <span>{option.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div>
            <label htmlFor={FIELD_IDS.portfolio} className="block text-lg font-bold">
              Link to something you&apos;ve made{" "}
              <span className="font-normal text-muted">(optional)</span>
            </label>
            <p id="waitlist-portfolio-hint" className="mt-1 text-muted">
              GitHub, a portfolio, Printables, a YouTube video. Anything works.
            </p>
            <input
              id={FIELD_IDS.portfolio}
              name="portfolio"
              type="url"
              inputMode="url"
              autoComplete="url"
              spellCheck={false}
              maxLength={PORTFOLIO_MAX}
              placeholder="https://"
              value={portfolio}
              onChange={(e) => {
                setPortfolio(e.target.value);
                revalidate({ portfolio: e.target.value });
              }}
              aria-invalid={errors.portfolio ? true : undefined}
              aria-describedby={
                errors.portfolio
                  ? "waitlist-portfolio-hint waitlist-portfolio-error"
                  : "waitlist-portfolio-hint"
              }
              className={`mt-2 ${fieldClass(Boolean(errors.portfolio))}`}
            />
            <FieldError id="waitlist-portfolio-error" message={errors.portfolio} />
          </div>
        </div>
      ) : null}

      {/* Note */}
      <div className="mt-8">
        <label htmlFor={FIELD_IDS.note} className="block text-lg font-bold">
          Anything you&apos;d like us to know?{" "}
          <span className="font-normal text-muted">(optional)</span>
        </label>
        <p id={noteHintId} className="mt-1 text-muted">
          {NOTE_HINTS[role || "none"]}
        </p>
        <textarea
          id={FIELD_IDS.note}
          name="note"
          rows={4}
          maxLength={NOTE_MAX}
          value={note}
          onChange={(e) => {
            setNote(e.target.value);
            revalidate({ note: e.target.value });
          }}
          aria-invalid={errors.note ? true : undefined}
          aria-describedby={[noteHintId, noteCountId, errors.note ? "waitlist-note-error" : ""]
            .filter(Boolean)
            .join(" ")}
          className={`mt-2 resize-y ${fieldClass(Boolean(errors.note))}`}
        />
        <p id={noteCountId} className="mt-1.5 text-right font-mono text-sm text-subtle">
          {note.length} of {NOTE_MAX} characters
        </p>
        <FieldError id="waitlist-note-error" message={errors.note} />
      </div>

      {/* Honeypot. Hidden from everyone, including screen readers and the
          keyboard. Only bots that fill every field ever touch it. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="waitlist-website">Leave this field empty</label>
        <input
          id="waitlist-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      {serverError ? (
        <div
          role="alert"
          className="mt-8 flex items-start gap-3 rounded-2xl border-2 border-danger bg-raised p-4 font-semibold text-danger"
        >
          <AlertIcon className="mt-0.5 size-6 shrink-0" />
          <p>{serverError}</p>
        </div>
      ) : null}

      <p className="mt-8 text-[0.95rem] text-muted">
        We&apos;ll only use your email for Waysole updates and, if you signed up
        to build, to reach out about joining. We won&apos;t sell or share it.
        Reply to any email from us and we&apos;ll delete your information. If
        you&apos;re under 13, please ask a parent or guardian to sign up for you.
      </p>

      {/* aria-disabled instead of disabled, so the button keeps focus while
          the request is in flight. */}
      <button
        type="submit"
        aria-disabled={submitting}
        className="mt-6 inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-full bg-cta px-7 text-lg font-semibold text-cta-fg transition-colors hover:bg-cta-hover aria-disabled:cursor-progress aria-disabled:opacity-80 sm:w-auto"
      >
        {submitting ? (
          <>
            <span
              className="size-5 animate-spin rounded-full border-[3px] border-cta-fg/30 border-t-cta-fg motion-reduce:animate-none"
              aria-hidden="true"
            />
            Joining…
          </>
        ) : (
          "Join the waitlist"
        )}
      </button>

      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>
    </form>
  );
}

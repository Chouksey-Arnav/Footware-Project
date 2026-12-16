import { site } from "@/lib/site";

/**
 * Placeholder mark: a sole seen from above with two sensing arcs ahead of the
 * toe. Swap the SVG for the final logo once it exists; keep the wordmark as
 * live text so screen readers and search engines read the name.
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M16 12.5c3.1 0 4.4 2.6 4.3 5.6-.1 2.5-1 3.6-1.1 5.6-.1 1.9.6 3.9-.6 5-1.1 1-4.1 1-5.2 0-1.2-1.1-.5-3.1-.6-5-.1-2-1-3.1-1.1-5.6-.1-3 1.2-5.6 4.3-5.6Z"
        fill="currentColor"
      />
      <path
        d="M10.2 9.6a8.4 8.4 0 0 1 11.6 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M6.9 6.2a13.2 13.2 0 0 1 18.2 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="size-8 text-signal" />
      <span className="text-xl font-extrabold tracking-tight text-text">
        {site.name}
      </span>
    </span>
  );
}

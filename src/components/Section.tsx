import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  lede?: ReactNode;
  children: ReactNode;
  className?: string;
};

/**
 * Every content section is a labelled landmark, so screen reader users can
 * jump between them from the regions list.
 */
export function Section({
  id,
  eyebrow,
  title,
  lede,
  children,
  className = "",
}: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`border-t border-line ${className}`}
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <p className="font-mono text-sm font-medium tracking-wide text-signal uppercase">
          {eyebrow}
        </p>
        <h2
          id={headingId}
          className="mt-3 max-w-3xl text-3xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl"
        >
          {title}
        </h2>
        {lede ? (
          <div className="mt-5 max-w-2xl text-lg text-muted">{lede}</div>
        ) : null}
        <div className="mt-12 sm:mt-14">{children}</div>
      </div>
    </section>
  );
}

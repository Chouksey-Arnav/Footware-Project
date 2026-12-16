import type { ReactNode } from "react";

import { container, serifHeading } from "@/components/ui";

type SectionProps = {
  id: string;
  title: string;
  lede?: ReactNode;
  children: ReactNode;
  /** "split" puts the heading in a left column, like the FAQ. */
  layout?: "stacked" | "split";
  className?: string;
};

/**
 * Every content section is a labelled landmark, so screen reader users can
 * jump between them from the regions list.
 */
export function Section({
  id,
  title,
  lede,
  children,
  layout = "stacked",
  className = "",
}: SectionProps) {
  const headingId = `${id}-heading`;
  const header = (
    <div className={layout === "split" ? "lg:sticky lg:top-28" : "max-w-3xl"}>
      <h2
        id={headingId}
        className={`${serifHeading} text-[2.5rem] leading-[1.08] sm:text-[3.25rem]`}
      >
        {title}
      </h2>
      {lede ? (
        <div className="mt-5 max-w-2xl text-lg text-muted">{lede}</div>
      ) : null}
    </div>
  );

  return (
    <section id={id} aria-labelledby={headingId} className={className}>
      <div className={`${container} py-20 sm:py-28`}>
        {layout === "split" ? (
          <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            {header}
            <div>{children}</div>
          </div>
        ) : (
          <>
            {header}
            <div className="mt-12 sm:mt-14">{children}</div>
          </>
        )}
      </div>
    </section>
  );
}

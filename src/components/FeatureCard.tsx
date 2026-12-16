import type { ReactNode } from "react";

const tints = {
  sage: "bg-tint-sage",
  plum: "bg-tint-plum",
  umber: "bg-tint-umber",
  slate: "bg-tint-slate",
} as const;

type FeatureCardProps = {
  tint: keyof typeof tints;
  title: ReactNode;
  children: ReactNode;
  /** A small product style mock. Decorative: the title and text carry the meaning. */
  mock: ReactNode;
};

/** A card with a tinted, grainy panel holding a mock, and text below it. */
export function FeatureCard({ tint, title, children, mock }: FeatureCardProps) {
  return (
    <li className="flex flex-col overflow-hidden rounded-3xl bg-card p-2">
      <div
        className={`grain relative h-60 overflow-hidden rounded-[1.25rem] ${tints[tint]}`}
        aria-hidden="true"
      >
        <div className="absolute inset-x-6 top-8 bottom-0 rounded-t-xl bg-raised p-5 shadow-[0_1px_2px_rgb(0_0_0/0.06),0_10px_30px_-12px_rgb(0_0_0/0.25)]">
          {mock}
        </div>
      </div>
      <div className="px-5 pt-6 pb-7">
        <h3 className="text-xl font-semibold">{title}</h3>
        <div className="mt-2.5 text-muted">{children}</div>
      </div>
    </li>
  );
}

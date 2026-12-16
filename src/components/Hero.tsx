import { ArrowRightIcon, ChevronRightIcon } from "@/components/icons";
import { JoinLink } from "@/components/JoinLink";
import { SoleVisual } from "@/components/SoleVisual";
import { btnPrimary, btnText, container, serifHeading } from "@/components/ui";

const readout = [
  { term: "Path ahead", detail: "Obstacle, ahead and to the right" },
  { term: "Cue", detail: "Two short pulses on the left side" },
  { term: "What you do", detail: "Step left, then keep walking" },
] as const;

export function Hero() {
  return (
    <section aria-labelledby="hero-heading">
      <div className={`${container} pt-14 pb-16 sm:pt-20 sm:pb-20`}>
        <JoinLink
          role="builder"
          className="group inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full bg-card py-1.5 pr-3 pl-4 text-[0.95rem] text-fg"
        >
          <span>Phase 1: putting together the core team</span>
          <span className="hidden h-4 w-px bg-line-strong sm:block" aria-hidden="true" />
          <span className="inline-flex items-center gap-1 font-semibold underline-offset-4 group-hover:underline">
            Help build it
            <ChevronRightIcon className="size-4" />
          </span>
        </JoinLink>

        <h1
          id="hero-heading"
          className={`${serifHeading} mt-7 max-w-4xl text-[3rem] leading-[1.02] sm:text-[4.5rem] lg:text-[5.25rem]`}
        >
          The sneaker that senses the way ahead.
        </h1>

        <p className="mt-7 max-w-2xl text-lg text-muted sm:text-[1.25rem] sm:leading-relaxed">
          Waysole puts obstacle sensors and gentle haptic guidance inside the
          sole of an everyday sneaker. We&apos;re building it in the open with
          and for people who are blind, have low vision, or have limited
          mobility, in a shoe that looks like a shoe.
        </p>

        <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
          <JoinLink className={btnPrimary}>Join the waitlist</JoinLink>
          <JoinLink role="builder" className={btnText}>
            Help build it
            <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-0.5" />
          </JoinLink>
        </div>

        <p className="mt-6 max-w-xl text-[0.95rem] text-subtle">
          Nothing is for sale, and joining the list is free.
        </p>
      </div>

      {/* Concept preview, framed like a product shot on a tinted panel. */}
      <div className={`${container} pb-8`}>
        <div className="grain rounded-[2rem] bg-tint-sage p-4 sm:p-10 lg:p-14">
          <figure className="overflow-hidden rounded-2xl bg-raised shadow-[0_1px_2px_rgb(0_0_0/0.06),0_12px_40px_-12px_rgb(0_0_0/0.18)]">
            <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5 sm:px-7">
              <span className="font-serif text-xl tracking-[-0.01em]">Waysole</span>
              <span className="rounded-full bg-card px-3 py-1 font-mono text-sm text-muted">
                Concept preview
              </span>
            </div>

            <div className="grid items-center gap-8 p-6 sm:p-10 md:grid-cols-[0.85fr_1.15fr] md:gap-12">
              <div className="mx-auto w-full max-w-[17rem]">
                <SoleVisual />
              </div>

              <div>
                <p className="font-serif text-[1.75rem] leading-tight tracking-[-0.01em] sm:text-[2rem]">
                  Step around it.
                </p>
                <dl className="mt-6 divide-y divide-line border-y border-line">
                  {readout.map((row) => (
                    <div
                      key={row.term}
                      className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6"
                    >
                      <dt className="text-[0.95rem] text-subtle">{row.term}</dt>
                      <dd className="font-medium">{row.detail}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 flex items-center gap-4" aria-hidden="true">
                  <span className="text-[0.95rem] text-subtle">Left</span>
                  <span className="flex gap-1.5">
                    <span className="size-3 rounded-full bg-mark ring-2 ring-fg" />
                    <span className="size-3 rounded-full bg-mark ring-2 ring-fg" />
                  </span>
                  <span className="ml-6 text-[0.95rem] text-subtle">Right</span>
                  <span className="flex gap-1.5">
                    <span className="size-3 rounded-full ring-2 ring-line-strong" />
                    <span className="size-3 rounded-full ring-2 ring-line-strong" />
                  </span>
                </div>
              </div>
            </div>

            <figcaption className="border-t border-line bg-card/60 px-5 py-3.5 text-[0.95rem] text-muted sm:px-7">
              Concept illustration of how one step would be guided. Nothing has
              been built yet.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

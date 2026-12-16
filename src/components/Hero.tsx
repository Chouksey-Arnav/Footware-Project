import { ArrowRightIcon } from "@/components/icons";
import { JoinLink } from "@/components/JoinLink";
import { SoleVisual } from "@/components/SoleVisual";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden">
      <div className="tactile-dots pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-sm text-muted">
            <span className="size-2 rounded-full bg-signal" aria-hidden="true" />
            Open source · Early stage
          </p>

          <h1
            id="hero-heading"
            className="mt-6 text-[2.6rem] leading-[1.05] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl"
          >
            The sneaker that senses{" "}
            <span className="text-signal">the way ahead.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl">
            Waysole puts obstacle sensors and gentle haptic guidance inside the
            sole of an everyday sneaker. We&apos;re building it in the open to
            help people who are blind, have low vision, or have limited mobility
            walk with more confidence, in a shoe that looks like a shoe.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <JoinLink className="inline-flex min-h-13 items-center justify-center rounded-full bg-signal px-7 text-lg font-bold text-ink transition-colors hover:bg-signal-hover">
              Join the waitlist
            </JoinLink>
            <JoinLink
              role="builder"
              className="group inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-line-strong px-7 text-lg font-semibold text-text transition-colors hover:border-text"
            >
              Help build it
              <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-0.5" />
            </JoinLink>
          </div>

          <p className="mt-8 max-w-lg text-[0.95rem] text-subtle">
            Right now we&apos;re putting together a small core team and designing
            the first digital prototype. Nothing is for sale, and we&apos;ll
            never ask you for money to join the list.
          </p>
        </div>

        <SoleVisual />
      </div>
    </section>
  );
}

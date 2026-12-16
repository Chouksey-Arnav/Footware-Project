import { ArrowRightIcon } from "@/components/icons";
import { JoinLink } from "@/components/JoinLink";
import { btnPrimary, btnText, container, serifHeading } from "@/components/ui";

export function ClosingCta() {
  return (
    <section aria-labelledby="closing-heading">
      <div className={`${container} py-24 text-center sm:py-32`}>
        <h2
          id="closing-heading"
          className={`${serifHeading} text-[2.5rem] leading-[1.08] sm:text-[3.5rem]`}
        >
          Help us take the first step.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
          Join the waitlist, or sign up to build. It&apos;s free, and we&apos;ll
          only email you when there&apos;s real news.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-5">
          <JoinLink className={btnPrimary}>Join the waitlist</JoinLink>
          <JoinLink role="builder" className={btnText}>
            Sign up as a builder
            <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-0.5" />
          </JoinLink>
        </div>
      </div>
    </section>
  );
}

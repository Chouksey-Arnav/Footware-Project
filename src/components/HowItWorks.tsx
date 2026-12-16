import { ChipIcon, PulseIcon, SenseIcon } from "@/components/icons";
import { Section } from "@/components/Section";

const steps = [
  {
    icon: SenseIcon,
    title: "Sense",
    body: "Small distance sensors near the toe scan the path just ahead of each step.",
  },
  {
    icon: ChipIcon,
    title: "Decide",
    body: "A low power microcontroller in the midsole turns those readings into one simple call: clear, slow down, or step around.",
  },
  {
    icon: PulseIcon,
    title: "Guide",
    body: "Small vibration motors along each side pulse to point you left or right, with a distinct pattern for stop. The goal is cues you can learn quickly and trust.",
  },
] as const;

export function HowItWorks() {
  return (
    <Section
      id="how"
      eyebrow="How it works"
      title="Sense. Decide. Guide."
      lede={
        <p>
          The v1 spec isn&apos;t locked yet. This is the approach the team is
          designing toward, and every part choice, schematic, and test result
          will be published as we make it.
        </p>
      }
    >
      <ol className="grid gap-4 lg:grid-cols-3">
        {steps.map(({ icon: StepIcon, title, body }, index) => (
          <li
            key={title}
            className="relative rounded-2xl border border-line bg-surface p-7 sm:p-8"
          >
            <div className="flex items-center justify-between">
              <StepIcon className="size-9 text-signal" />
              <span
                className="font-mono text-sm text-subtle"
                aria-hidden="true"
              >
                0{index + 1}
              </span>
            </div>
            <h3 className="mt-6 text-2xl font-bold">
              <span className="sr-only">Step {index + 1}: </span>
              {title}
            </h3>
            <p className="mt-2 text-muted">{body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

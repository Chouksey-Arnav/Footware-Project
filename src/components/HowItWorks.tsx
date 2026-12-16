import { FeatureCard } from "@/components/FeatureCard";
import { Section } from "@/components/Section";

function MockHeader({ title, tag }: { title: string; tag: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-[0.95rem] font-semibold">{title}</span>
      <span className="rounded-full bg-card px-2.5 py-0.5 font-mono text-xs text-muted">{tag}</span>
    </div>
  );
}

function SenseMock() {
  const zones = [
    { label: "Left", width: "w-full", note: "Clear" },
    { label: "Ahead", width: "w-full", note: "Clear" },
    { label: "Right", width: "w-1/3", note: "1 m" },
  ];
  return (
    <>
      <MockHeader title="Toe sensor" tag="Example" />
      <ul className="mt-5 space-y-3.5">
        {zones.map((zone) => (
          <li key={zone.label} className="grid grid-cols-[3.5rem_1fr_2.5rem] items-center gap-3 text-sm">
            <span className="text-muted">{zone.label}</span>
            <span className="h-2 rounded-full bg-card">
              <span
                className={`block h-2 rounded-full ${zone.width} ${
                  zone.note === "Clear" ? "bg-line-strong" : "bg-danger"
                }`}
              />
            </span>
            <span className={zone.note === "Clear" ? "text-muted" : "font-semibold text-danger"}>
              {zone.note}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

function DecideMock() {
  const options = ["Clear", "Slow down", "Step around"];
  return (
    <>
      <MockHeader title="Decision" tag="Every step" />
      <ul className="mt-4 space-y-2">
        {options.map((option) => {
          const chosen = option === "Step around";
          return (
            <li
              key={option}
              className={`flex items-center justify-between rounded-lg border px-3.5 py-2 text-sm ${
                chosen ? "border-fg bg-mark font-semibold text-mark-fg" : "border-line text-muted"
              }`}
            >
              {option}
              {chosen ? <span>Chosen</span> : null}
            </li>
          );
        })}
      </ul>
    </>
  );
}

function GuideMock() {
  return (
    <>
      <MockHeader title="Haptic cue" tag="Left" />
      <div className="mt-5 flex items-end justify-center gap-10">
        {(["Left", "Right"] as const).map((side) => (
          <div key={side} className="flex flex-col items-center gap-2">
            <div className="relative h-24 w-11 rounded-[1.4rem] border-2 border-line-strong bg-card">
              <span
                className={`absolute top-9 size-3 rounded-full ${
                  side === "Left" ? "-left-1.5 bg-mark ring-2 ring-fg" : "-right-1.5 ring-2 ring-line-strong bg-raised"
                }`}
              />
              <span
                className={`absolute top-14 size-3 rounded-full ${
                  side === "Left" ? "-left-1.5 bg-mark ring-2 ring-fg" : "-right-1.5 ring-2 ring-line-strong bg-raised"
                }`}
              />
            </div>
            <span className="text-sm text-muted">{side}</span>
          </div>
        ))}
      </div>
    </>
  );
}

export function HowItWorks() {
  return (
    <Section
      id="how"
      title="Sense. Decide. Guide."
      lede={
        <p>
          The v1 spec isn&apos;t locked yet. This is the approach the team is
          designing toward, and every part choice, schematic, and test result
          will be published as we make it.
        </p>
      }
    >
      <ol className="grid gap-3 lg:grid-cols-3">
        <FeatureCard
          tint="slate"
          mock={<SenseMock />}
          title={
            <>
              <span className="sr-only">Step 1: </span>Sense the path ahead
            </>
          }
        >
          Small distance sensors near the toe scan the path just ahead of each
          step.
        </FeatureCard>
        <FeatureCard
          tint="umber"
          mock={<DecideMock />}
          title={
            <>
              <span className="sr-only">Step 2: </span>Decide in a split second
            </>
          }
        >
          A low power microcontroller in the midsole turns those readings into
          one simple call: clear, slow down, or step around.
        </FeatureCard>
        <FeatureCard
          tint="sage"
          mock={<GuideMock />}
          title={
            <>
              <span className="sr-only">Step 3: </span>Guide with a gentle pulse
            </>
          }
        >
          Small vibration motors along each side pulse to point you left or
          right, with a distinct pattern for stop. The goal is cues you can
          learn quickly and trust.
        </FeatureCard>
      </ol>
    </Section>
  );
}

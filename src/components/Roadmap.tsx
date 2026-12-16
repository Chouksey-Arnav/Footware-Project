import { Section } from "@/components/Section";
import { card } from "@/components/ui";

type Phase = {
  label: string;
  title: string;
  timing: string;
  body: string;
  current?: boolean;
};

const phases: Phase[] = [
  {
    label: "Phase 1",
    title: "Digital prototype",
    timing: "Now · about 2 to 5 months",
    body: "Fully remote. The engineering team builds the 3D CAD assembly, circuit schematics, and simulations from their laptops, with $0 spent on parts. The waitlist shows grant reviewers there's real demand.",
    current: true,
  },
  {
    label: "Phase 2",
    title: "Funding",
    timing: "Next",
    body: "We take the finished digital prototype and the waitlist to youth hardware grants and competitions that can pay for parts.",
  },
  {
    label: "Phase 3",
    title: "Build and test v1",
    timing: "After funding",
    body: "Parts ship to one assembly lead, who builds the first physical pair. Testing happens with an adult safety advisor, and we bring it to youth hardware events and science fairs.",
  },
  {
    label: "Phase 4",
    title: "Pre-assembled pairs",
    timing: "Later · roughly 12 to 16+ months out",
    body: "Further down the road, we plan to sell finished pairs. The blueprints and code stay public the whole time.",
  },
];

export function Roadmap() {
  return (
    <Section
      id="roadmap"
      title="Where we are, and what comes next."
      lede={
        <p>
          These are honest estimates from a student team, not promises. When
          plans change, this page will too.
        </p>
      }
    >
      <ol className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        {phases.map((phase) => (
          <li
            key={phase.label}
            aria-current={phase.current ? "step" : undefined}
            className={`flex flex-col p-7 ${
              phase.current ? "rounded-3xl bg-raised ring-2 ring-fg" : card
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-sm text-subtle">{phase.label}</span>
              {phase.current ? (
                <span className="rounded-full bg-cta px-3 py-0.5 text-sm font-semibold text-cta-fg">
                  We are here
                </span>
              ) : null}
            </div>
            <h3 className="mt-6 font-serif text-[1.75rem] leading-tight tracking-[-0.01em]">
              {phase.title}
            </h3>
            <p className="mt-1 text-[0.95rem] font-semibold">{phase.timing}</p>
            <p className="mt-3 text-muted">{phase.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

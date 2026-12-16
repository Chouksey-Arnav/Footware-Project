import { ArrowRightIcon, CheckIcon, ChipIcon, CodeIcon, CubeIcon, MegaphoneIcon } from "@/components/icons";
import { JoinLink } from "@/components/JoinLink";
import { Section } from "@/components/Section";
import { btnPrimary, card } from "@/components/ui";

const roles = [
  {
    icon: CubeIcon,
    title: "CAD and mechanical",
    body: "Model the sole, the sensor housings, and how everything fits inside a real sneaker.",
  },
  {
    icon: ChipIcon,
    title: "Electronics",
    body: "Draw the schematics, choose sensors, motors, and power, then simulate them.",
  },
  {
    icon: CodeIcon,
    title: "Firmware",
    body: "Write the logic that turns raw sensor readings into clear, consistent cues.",
  },
  {
    icon: MegaphoneIcon,
    title: "Strategy and outreach",
    body: "Recruit builders, find grants and competitions, and help tell the story.",
  },
] as const;

const facts = [
  "100% remote during Phase 1",
  "$0 in parts: just your laptop",
  "Students welcome, and still learning counts",
  "Your work is public on GitHub with your name on it",
] as const;

export function BuildWithUs() {
  return (
    <Section
      id="build"
      title="We're looking for our first builders."
      lede={
        <p>
          Waysole is at day zero, which means the first few people shape
          everything. We&apos;re putting together a core team of four to six.
          If you can CAD, wire a circuit, or write firmware, or you want to
          learn alongside someone who can, there&apos;s a seat for you.
        </p>
      }
    >
      <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr]">
        <ul className="grid gap-3 sm:grid-cols-2">
          {roles.map(({ icon: RoleIcon, title, body }) => (
            <li key={title} className={`${card} p-7`}>
              <RoleIcon className="size-7 text-fg" />
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-1.5 text-muted">{body}</p>
            </li>
          ))}
        </ul>

        <div className="grain flex flex-col rounded-3xl bg-tint-plum p-2">
          <div className="flex h-full flex-col rounded-[1.25rem] bg-raised p-7 sm:p-8">
            <h3 className="font-serif text-[1.85rem] leading-tight tracking-[-0.01em]">
              What joining looks like
            </h3>
            <ul className="mt-6 space-y-3.5">
              {facts.map((fact) => (
                <li key={fact} className="flex gap-3">
                  <CheckIcon className="mt-1 size-5 shrink-0 text-success" />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-muted">
              Sign up as a builder and we&apos;ll reach out for a quick 10 minute
              chat.
            </p>
            <JoinLink role="builder" className={`${btnPrimary} group mt-7 self-start`}>
              Sign up as a builder
              <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-0.5" />
            </JoinLink>
          </div>
        </div>
      </div>
    </Section>
  );
}

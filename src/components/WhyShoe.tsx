import { HandsIcon, LayersIcon, QuietIcon, ShoeIcon } from "@/components/icons";
import { Section } from "@/components/Section";
import { card } from "@/components/ui";

const goals = [
  {
    icon: HandsIcon,
    title: "Hands free",
    body: "Guidance comes through your feet, so your hands stay free for a cane, a railing, a bag, or someone's arm.",
  },
  {
    icon: ShoeIcon,
    title: "Looks like a sneaker",
    body: "The electronics live inside the sole. From the outside it should look like something you'd pick for style, not something prescribed.",
  },
  {
    icon: QuietIcon,
    title: "Felt, not heard",
    body: "Gentle pulses on one side of the foot. No beeping that announces you to the whole street.",
  },
  {
    icon: LayersIcon,
    title: "An extra layer, not a replacement",
    body: "Designed to work alongside a white cane or guide dog, never instead of them.",
  },
] as const;

export function WhyShoe() {
  return (
    <Section
      id="why"
      title="Assistive tech that doesn't look like assistive tech."
      lede={
        <p>
          Most wearable navigation aids sit on the wrist, chest, or head, and
          many of them look like medical equipment. A shoe is something almost
          everyone already wears. These four goals guide every decision for v1.
        </p>
      }
    >
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {goals.map(({ icon: GoalIcon, title, body }) => (
          <li key={title} className={`${card} p-7`}>
            <GoalIcon className="size-7 text-fg" />
            <h3 className="mt-6 text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-muted">{body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

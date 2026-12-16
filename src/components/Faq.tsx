import type { ReactNode } from "react";

import { PlusIcon } from "@/components/icons";
import { Section } from "@/components/Section";

const faqs: Array<{ q: string; a: ReactNode }> = [
  {
    q: "Does Waysole replace a white cane or guide dog?",
    a: "No. It's designed as an extra layer that works alongside them. Canes and guide dogs are proven mobility tools, and nothing on this page suggests otherwise.",
  },
  {
    q: "When can I get a pair?",
    a: "Not for a while. Right now we're designing a digital prototype. After that comes funding, then building and testing a physical v1. Finished pairs are roughly 12 to 16 months away or more, and we'll tell the waitlist first.",
  },
  {
    q: "How much will it cost?",
    a: "We don't know yet, and we won't guess. Keeping it affordable is a core goal, and because the designs are open, anyone with the skills will be able to build their own.",
  },
  {
    q: "Is it safe?",
    a: "Safety comes before speed. The physical prototype will be tested with an adult safety advisor before it goes anywhere near a sidewalk, and nothing will be sold until it has been tested properly.",
  },
  {
    q: "What does open source mean here?",
    a: "The CAD models, circuit designs, and code will be public on GitHub. Anyone can read them, suggest changes, or build their own pair. Selling finished pairs later works the same way it does for Arduino and Prusa.",
  },
  {
    q: "Who's building this?",
    a: "A small team of students, just getting started. We're recruiting CAD, electronics, and firmware builders now, and we'd especially love input from people who would actually wear Waysole.",
  },
  {
    q: "I can't CAD or code. Can I still help?",
    a: "Yes. We need people for outreach, grant writing, and testing ideas with real users. Pick \"I want to help build it\" on the form and tell us what you're good at in the note.",
  },
  {
    q: "Do builders need to buy parts or ship anything?",
    a: "No. Phase 1 is entirely digital: CAD, schematics, and simulation on your own laptop. Once we're funded, parts go to a single assembly lead, so nobody else has to buy or ship hardware.",
  },
  {
    q: "What happens to my email?",
    a: "We use it to send Waysole updates and, if you signed up to build, to reach out about joining. We don't sell it or share it. Reply to any email from us and we'll delete your information.",
  },
];

export function Faq() {
  return (
    <Section
      id="faq"
      layout="split"
      title="Common questions"
      lede={<p>Straight answers on safety, cost, timing, and your data.</p>}
    >
      {/* Native details/summary: keyboard and screen reader support for free,
          and every answer is readable even without JavaScript. */}
      <div className="divide-y divide-line border-y border-line">
        {faqs.map(({ q, a }) => (
          <details key={q} className="group">
            <summary className="flex items-center justify-between gap-6 py-5 text-left text-[1.0625rem] font-medium">
              <span>{q}</span>
              <PlusIcon className="size-5 shrink-0 text-fg transition-transform duration-200 group-open:rotate-45" />
            </summary>
            <div className="max-w-prose pb-6 text-muted">{a}</div>
          </details>
        ))}
      </div>
    </Section>
  );
}

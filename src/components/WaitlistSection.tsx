import { container, serifHeading } from "@/components/ui";
import { WaitlistForm } from "@/components/WaitlistForm";

const reasons = [
  {
    title: "It helps us get funded",
    body: "Grant reviewers want proof that people care. Every name on this list is part of that proof.",
  },
  {
    title: "You get a say",
    body: "If you'd use Waysole, or you support someone who would, we want to hear what matters to you before we lock the design.",
  },
  {
    title: "No spam",
    body: "Updates only when there's real progress. Nothing to buy.",
  },
] as const;

export function WaitlistSection() {
  return (
    <section id="join" aria-labelledby="join-heading">
      <div className={`${container} py-20 sm:py-28`}>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <h2
              id="join-heading"
              className={`${serifHeading} text-[2.5rem] leading-[1.08] sm:text-[3.25rem]`}
            >
              Join the waitlist.
            </h2>
            <p className="mt-5 text-lg text-muted">
              Tell us a little about yourself so we can send you the right
              updates. It takes about a minute.
            </p>
            <ul className="mt-10 divide-y divide-line border-y border-line">
              {reasons.map((reason) => (
                <li key={reason.title} className="py-5">
                  <h3 className="font-semibold">{reason.title}</h3>
                  <p className="mt-1 text-muted">{reason.body}</p>
                </li>
              ))}
            </ul>
          </div>

          <WaitlistForm />
        </div>
      </div>
    </section>
  );
}

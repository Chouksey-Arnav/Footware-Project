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
    <section
      id="join"
      aria-labelledby="join-heading"
      className="border-t border-line bg-gradient-to-b from-surface/40 to-ink"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="font-mono text-sm font-medium tracking-wide text-signal uppercase">
            Waitlist
          </p>
          <h2
            id="join-heading"
            className="mt-3 text-3xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl"
          >
            Join the waitlist.
          </h2>
          <p className="mt-5 text-lg text-muted">
            Tell us a little about yourself so we can send you the right
            updates. It takes about a minute.
          </p>
          <ul className="mt-10 space-y-6">
            {reasons.map((reason) => (
              <li key={reason.title} className="border-l-2 border-signal pl-5">
                <h3 className="font-bold">{reason.title}</h3>
                <p className="mt-1 text-muted">{reason.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <WaitlistForm />
      </div>
    </section>
  );
}

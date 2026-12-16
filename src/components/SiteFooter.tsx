import { Logo } from "@/components/Logo";
import { container } from "@/components/ui";
import { site } from "@/lib/site";

const linkClass = "text-muted underline-offset-4 hover:text-fg hover:underline";

export function SiteFooter() {
  return (
    <footer className="bg-card">
      <div className={`${container} grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]`}>
        <div className="max-w-md">
          <Logo />
          <p className="mt-5 text-[0.95rem] text-muted">
            An early stage, student led, open source project. Waysole is a
            prototype, not a medical device, and it isn&apos;t a substitute for
            a white cane, a guide dog, or orientation and mobility training.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-[0.95rem] font-semibold">Project</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem]">
            <li><a href="#how" className={linkClass}>How it works</a></li>
            <li><a href="#roadmap" className={linkClass}>Roadmap</a></li>
            <li><a href="#faq" className={linkClass}>FAQ</a></li>
          </ul>
        </nav>

        <div>
          <h2 className="text-[0.95rem] font-semibold">Get involved</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem]">
            <li><a href="#join" className={linkClass}>Join the waitlist</a></li>
            <li><a href="#build" className={linkClass}>Build with us</a></li>
            {site.githubUrl ? (
              <li><a href={site.githubUrl} className={linkClass}>GitHub</a></li>
            ) : null}
            {site.contactEmail ? (
              <li>
                <a href={`mailto:${site.contactEmail}`} className={linkClass}>
                  {site.contactEmail}
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>
      <div className={`${container} border-t border-line py-6 text-[0.95rem] text-subtle`}>
        Code released under the MIT License.
      </div>
    </footer>
  );
}

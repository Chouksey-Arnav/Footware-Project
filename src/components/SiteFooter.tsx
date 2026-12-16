import { Logo } from "@/components/Logo";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-md">
          <Logo />
          <p className="mt-4 text-[0.95rem] text-subtle">
            An early stage, student led, open source project. Waysole is a
            prototype, not a medical device, and it isn&apos;t a substitute for
            a white cane, a guide dog, or orientation and mobility training.
          </p>
        </div>

        <ul className="flex flex-col gap-2 text-[0.95rem]">
          <li>
            <a href="#join" className="text-muted underline-offset-4 hover:text-text hover:underline">
              Join the waitlist
            </a>
          </li>
          <li>
            <a href="#build" className="text-muted underline-offset-4 hover:text-text hover:underline">
              Build with us
            </a>
          </li>
          {site.githubUrl ? (
            <li>
              <a href={site.githubUrl} className="text-muted underline-offset-4 hover:text-text hover:underline">
                GitHub
              </a>
            </li>
          ) : null}
          {site.contactEmail ? (
            <li>
              <a
                href={`mailto:${site.contactEmail}`}
                className="text-muted underline-offset-4 hover:text-text hover:underline"
              >
                {site.contactEmail}
              </a>
            </li>
          ) : null}
        </ul>
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-10 font-mono text-sm text-subtle sm:px-8">
        Code released under the MIT License.
      </div>
    </footer>
  );
}

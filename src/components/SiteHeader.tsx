import { JoinLink } from "@/components/JoinLink";
import { Logo } from "@/components/Logo";
import { navLinks, site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-ink/85 backdrop-blur-md supports-[backdrop-filter]:bg-ink/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#top" className="rounded-md" aria-label={`${site.name}, back to top`}>
          <Logo />
        </a>

        {/* No hamburger menu on small screens: the page is one scroll, and a
            hidden menu adds focus traps for little gain. */}
        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-md px-3 py-2 text-[0.95rem] text-muted transition-colors hover:text-text"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <JoinLink className="inline-flex min-h-11 items-center rounded-full bg-signal px-5 text-[0.95rem] font-bold text-ink transition-colors hover:bg-signal-hover">
          Join the waitlist
        </JoinLink>
      </div>
    </header>
  );
}

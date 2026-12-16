import { JoinLink } from "@/components/JoinLink";
import { Logo } from "@/components/Logo";
import { btnPrimary, container } from "@/components/ui";
import { navLinks, site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-canvas/90 backdrop-blur-md supports-[backdrop-filter]:bg-canvas/75">
      <div className={`${container} flex h-[4.5rem] items-center justify-between gap-6`}>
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
                  className="rounded-md px-3 py-2 text-[0.98rem] text-fg underline-offset-4 hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <JoinLink className={`${btnPrimary} min-h-11 px-5 text-[0.98rem]`}>
          Join the waitlist
        </JoinLink>
      </div>
    </header>
  );
}

/**
 * Site-wide settings. Everything that might change before launch lives here,
 * so renaming the project or adding links is a one-file edit.
 */
export const site = {
  name: "Waysole",
  tagline: "The sneaker that senses the way ahead.",
  description:
    "Waysole is an open source sneaker prototype with obstacle sensors and gentle haptic guidance built into the sole, designed with and for people who are blind, have low vision, or have limited mobility.",
  /** Public URL once deployed, for example https://waysole.org. Optional. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "",
  /** Link to the GitHub organization once it exists. Hidden until set. */
  githubUrl: process.env.NEXT_PUBLIC_GITHUB_URL ?? "",
  /** Public contact address. Hidden until set. */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  /**
   * Search engines are told to stay away until this is "true".
   * The team agreed to hold off on a public push until the first builders join.
   */
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
} as const;

export const navLinks = [
  { href: "#why", label: "Why a shoe" },
  { href: "#how", label: "How it works" },
  { href: "#roadmap", label: "Roadmap" },
  { href: "#build", label: "Build with us" },
  { href: "#faq", label: "FAQ" },
] as const;

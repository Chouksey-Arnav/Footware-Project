import { CodeIcon, ShoeIcon } from "@/components/icons";
import { Section } from "@/components/Section";
import { site } from "@/lib/site";

export function OpenSource() {
  return (
    <Section
      id="open-source"
      eyebrow="Open source"
      title="Open blueprints now. Finished pairs later."
      lede={
        <p>
          Waysole follows the same model as Arduino and Prusa. The designs and
          code are public, so anyone can inspect them, learn from them, or build
          their own. People who&apos;d rather not solder will eventually be able
          to buy a pair that&apos;s ready to wear.
        </p>
      }
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface p-7 sm:p-8">
          <CodeIcon className="size-8 text-signal" />
          <h3 className="mt-5 text-xl font-bold">Build it yourself</h3>
          <p className="mt-2 text-muted">
            CAD files, schematics, firmware, and a parts list, all public on
            GitHub as soon as they exist.
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-7 sm:p-8">
          <ShoeIcon className="size-8 text-signal" />
          <h3 className="mt-5 text-xl font-bold">Or wear it ready</h3>
          <p className="mt-2 text-muted">
            Pre-assembled pairs come later, for anyone who just wants shoes that
            work.
          </p>
        </div>
      </div>

      <p className="mt-8 max-w-2xl text-muted">
        Why open? Assistive technology is often expensive and closed. Open
        designs let anyone check how it works, repair it, and adapt it to their
        own needs.{" "}
        {site.githubUrl ? (
          <a
            href={site.githubUrl}
            className="font-semibold text-signal underline decoration-2 hover:text-signal-hover"
          >
            Follow the code on GitHub
          </a>
        ) : (
          <span className="text-subtle">
            The GitHub organization is being set up.
          </span>
        )}
      </p>
    </Section>
  );
}

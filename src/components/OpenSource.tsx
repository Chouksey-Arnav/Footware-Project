import { CodeIcon, ShoeIcon } from "@/components/icons";
import { Section } from "@/components/Section";
import { card } from "@/components/ui";
import { site } from "@/lib/site";

export function OpenSource() {
  return (
    <Section
      id="open-source"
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
      <div className="grid gap-3 md:grid-cols-2">
        <div className={`${card} p-8`}>
          <CodeIcon className="size-7 text-fg" />
          <h3 className="mt-6 text-xl font-semibold">Build it yourself</h3>
          <p className="mt-2 text-muted">
            CAD files, schematics, firmware, and a parts list, all public on
            GitHub as soon as they exist.
          </p>
        </div>
        <div className={`${card} p-8`}>
          <ShoeIcon className="size-7 text-fg" />
          <h3 className="mt-6 text-xl font-semibold">Or wear it ready</h3>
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
          <a href={site.githubUrl} className="font-semibold text-fg underline decoration-2">
            Follow the code on GitHub
          </a>
        ) : (
          <span className="text-subtle">The GitHub organization is being set up.</span>
        )}
      </p>
    </Section>
  );
}

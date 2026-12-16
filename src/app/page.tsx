import { BuildWithUs } from "@/components/BuildWithUs";
import { ClosingCta } from "@/components/ClosingCta";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { OpenSource } from "@/components/OpenSource";
import { Roadmap } from "@/components/Roadmap";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WaitlistSection } from "@/components/WaitlistSection";
import { WhyShoe } from "@/components/WhyShoe";

export default function Home() {
  return (
    <>
      <div id="top" />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <Hero />
        <WhyShoe />
        <HowItWorks />
        <Roadmap />
        <OpenSource />
        <BuildWithUs />
        <WaitlistSection />
        <Faq />
        <ClosingCta />
      </main>
      <SiteFooter />
    </>
  );
}

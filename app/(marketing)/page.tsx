import { Hero } from "@/components/marketing/sections/hero";
import { Trust } from "@/components/marketing/sections/trust";
import { Problem } from "@/components/marketing/sections/problem";
import { Solution } from "@/components/marketing/sections/solution";
import { HowItWorks } from "@/components/marketing/sections/how-it-works";
import { Features } from "@/components/marketing/sections/features";
import { Repurposing } from "@/components/marketing/sections/repurposing";
import { Different } from "@/components/marketing/sections/different";
import { IdealFor } from "@/components/marketing/sections/ideal-for";
import { CtaBanner } from "@/components/marketing/sections/cta-banner";
import { Faq } from "@/components/marketing/sections/faq";
import { FinalCta } from "@/components/marketing/sections/final-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Trust />
      <Problem />
      <Solution />
      <HowItWorks />
      <Features />
      <Repurposing />
      <Different />
      <IdealFor />
      <CtaBanner />
      <Faq />
      <FinalCta />
    </>
  );
}

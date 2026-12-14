import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroSection } from "@/components/sections/hero-section";
import { ProblemSection } from "@/components/sections/problem-section";
import { ValuesSection } from "@/components/sections/values-section";
import { FlowSection } from "@/components/sections/flow-section";
import { BenefitsSection } from "@/components/sections/benefits-section";
import { FinalCtaSection } from "@/components/sections/final-cta-section";

// 기획안 5번 '섹션 순서'와 같은 순서로 배치해요.
export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <ProblemSection />
        <ValuesSection />
        <FlowSection />
        <BenefitsSection />
        <FinalCtaSection />
      </main>
      <SiteFooter />
    </>
  );
}

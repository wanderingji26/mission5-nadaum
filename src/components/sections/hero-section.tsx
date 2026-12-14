import { Button } from "@/components/ui/button";
import { EmailSignupForm } from "@/components/shared/email-signup-form";
import { hero } from "@/lib/content";

// 2. 히어로: 큰 문구, 한 줄 소개, 이메일 폼과 보조 CTA (가이드 필수 섹션)
export function HeroSection() {
  return (
    <section id="intro" className="scroll-mt-20 px-5 pt-20 pb-16 md:pt-28 md:pb-24">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        <h1 className="text-3xl font-bold tracking-tight md:text-5xl">{hero.headline}</h1>
        <p className="text-lg text-muted-foreground">{hero.subcopy}</p>
        <EmailSignupForm id="hero-email" />
        <Button asChild variant="link">
          <a href="#flow">{hero.secondaryCta}</a>
        </Button>
      </div>
    </section>
  );
}

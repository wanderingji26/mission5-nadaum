import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmailSignupForm } from "@/components/shared/email-signup-form";
import { hero } from "@/lib/content";

// 2. 히어로: 큰 문구, 한 줄 소개, 이메일 폼과 보조 CTA (가이드 필수 섹션)
export function HeroSection() {
  return (
    <section id="intro" className="scroll-mt-20 px-5 pt-16 pb-16 md:pt-28 md:pb-24">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        <p className="rounded-full border bg-card px-4 py-1.5 text-xs text-muted-foreground md:text-sm">
          {hero.eyebrow}
        </p>
        <h1 className="text-3xl leading-tight font-bold tracking-tight text-balance md:text-5xl md:leading-tight">
          {hero.headline}
        </h1>
        <p className="max-w-xl text-base text-muted-foreground text-balance md:text-lg">{hero.subcopy}</p>
        <EmailSignupForm id="hero-email" />
        <Button asChild variant="link" className="text-muted-foreground">
          <a href="#flow">
            {hero.secondaryCta}
            <ArrowDown aria-hidden="true" />
          </a>
        </Button>
      </div>
    </section>
  );
}

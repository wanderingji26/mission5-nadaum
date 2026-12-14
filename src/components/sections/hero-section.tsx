import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmailSignupForm } from "@/components/shared/email-signup-form";
import { HeroArt } from "@/components/shared/hero-art";
import { hero } from "@/lib/content";

// 2. 히어로: 큰 문구, 한 줄 소개, 이메일 폼과 보조 CTA (가이드 필수 섹션)
// 기존 Nadaum 앱 홈 화면처럼: 기울인 영어 한 줄 + 왼쪽 정렬 + 오른쪽 새싹 그림
export function HeroSection() {
  return (
    <section id="intro" className="scroll-mt-20 px-5 pt-10 md:pt-20">
      <div className="mx-auto max-w-5xl border-b pb-12 md:pb-20">
        <div className="flex items-center gap-3">
          <p className="font-serif text-lg text-terracotta-text italic">
            {hero.tagline}
          </p>
          <span className="h-px flex-1 bg-border" aria-hidden="true" />
        </div>

        <div className="mt-4 grid items-center gap-10 md:grid-cols-[1.3fr_1fr]">
          <div className="flex flex-col gap-5">
            <div className="flex items-start gap-3">
              <h1 className="flex-1 text-[26px] leading-[34px] font-bold text-balance md:text-5xl md:leading-tight">
                {hero.headline}
              </h1>
              <HeroArt className="-mt-2 w-[110px] shrink-0 md:hidden" />
            </div>
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              {hero.subcopy}
            </p>
            <EmailSignupForm id="hero-email" />
            <Button
              asChild
              variant="link"
              className="self-start px-0 text-muted-foreground"
            >
              <a href="#flow">
                {hero.secondaryCta}
                <ArrowDown aria-hidden="true" />
              </a>
            </Button>
          </div>
          <HeroArt className="hidden w-full max-w-[300px] justify-self-center md:block" />
        </div>
      </div>
    </section>
  );
}

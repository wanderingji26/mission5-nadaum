import { EmailSignupForm } from "@/components/shared/email-signup-form";
import { finalCta } from "@/lib/content";

// 7. 최종 CTA: 짧은 문구와 이메일 폼 한 번 더 (가이드 필수 섹션)
export function FinalCtaSection() {
  return (
    <section id="start" className="scroll-mt-20 px-5 py-20 md:py-28">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 rounded-2xl border bg-card px-6 py-12 text-center md:px-12 md:py-16">
        <h2 className="text-2xl font-semibold tracking-tight md:text-4xl">{finalCta.headline}</h2>
        <p className="text-muted-foreground text-balance">{finalCta.subcopy}</p>
        <EmailSignupForm id="final-email" />
      </div>
    </section>
  );
}

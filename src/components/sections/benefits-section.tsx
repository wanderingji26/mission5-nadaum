import { Section } from "@/components/shared/section";
import { benefits } from "@/lib/content";

// 6. 기대효과: 나만의 기준 문장, 하루 돌아보기 기록, 책의 도구를 실제로 해 보기
export function BenefitsSection() {
  return (
    <Section id="benefits" title="Nadaum과 함께하면">
      <ul className="grid gap-4 md:grid-cols-3">
        {benefits.map((benefit) => (
          <li key={benefit.title} className="rounded-xl border bg-card p-6">
            <p className="font-medium">{benefit.title}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

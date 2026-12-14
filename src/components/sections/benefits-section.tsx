import { Section } from "@/components/shared/section";
import { InfoCard } from "@/components/shared/info-card";
import { benefits, benefitsSection } from "@/lib/content";

// 6. 기대효과: 나만의 기준 문장, 하루 돌아보기 기록, 책의 도구를 실제로 해 보기
export function BenefitsSection() {
  return (
    <Section
      id="benefits"
      title={benefitsSection.title}
      description={benefitsSection.description}
      className="bg-secondary/50"
    >
      <ul className="grid gap-4 md:grid-cols-3">
        {benefits.map((benefit) => (
          <li key={benefit.title}>
            <InfoCard {...benefit} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

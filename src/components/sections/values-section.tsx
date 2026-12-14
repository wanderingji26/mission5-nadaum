import { Section } from "@/components/shared/section";
import { ValueCard } from "@/components/shared/value-card";
import { ValuesCarousel } from "@/components/shared/values-carousel";
import { values, valuesSection } from "@/lib/content";

// 4. 핵심 가치 카드 (기능 소개)
// - 휴대폰: 옆으로 넘기는 카드 (설명이 카드 안에 바로 보여요)
// - PC(md 이상): 한 줄에 3개, 카드를 누르면 설명이 열려요 (선택 인터랙션)
export function ValuesSection() {
  return (
    <Section
      id="values"
      title={valuesSection.title}
      description={valuesSection.description}
    >
      <ValuesCarousel />
      <ul className="hidden items-start gap-4 md:grid md:grid-cols-3">
        {values.map((value, index) => (
          <li key={value.name}>
            <ValueCard
              {...value}
              tone={index % 2 === 0 ? "sage" : "terracotta"}
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}

import { Section } from "@/components/shared/section";
import { ValueCard } from "@/components/shared/value-card";
import { values, valuesSection } from "@/lib/content";

// 4. 핵심 가치 카드: 카드를 누르면 설명이 열려요 (기능 소개, 선택 인터랙션)
export function ValuesSection() {
  return (
    <Section
      id="values"
      title={valuesSection.title}
      description={valuesSection.description}
      className="bg-secondary/50"
    >
      <ul className="grid items-start gap-4 sm:grid-cols-2 md:grid-cols-3">
        {values.map((value) => (
          <li key={value.name}>
            <ValueCard {...value} />
          </li>
        ))}
      </ul>
      <p className="mt-8 text-center text-sm text-muted-foreground text-balance">{valuesSection.more}</p>
    </Section>
  );
}

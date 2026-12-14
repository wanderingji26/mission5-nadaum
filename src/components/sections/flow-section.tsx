import { Section } from "@/components/shared/section";
import { InfoCard } from "@/components/shared/info-card";
import { flowSection, flowSteps } from "@/lib/content";

// 5. 사용 흐름: 질문에 답하기 → 나의 가치관 정의 → 매일 돌아보기 (보조 CTA가 여기로 스크롤)
export function FlowSection() {
  return (
    <Section id="flow" title={flowSection.title} description={flowSection.description}>
      <ol className="grid gap-4 md:grid-cols-3">
        {flowSteps.map((item, index) => (
          <li key={item.title}>
            <InfoCard {...item} eyebrow={`STEP ${index + 1}`} />
          </li>
        ))}
      </ol>
    </Section>
  );
}

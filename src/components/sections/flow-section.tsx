import { Section } from "@/components/shared/section";
import { flowSteps } from "@/lib/content";

// 5. 사용 흐름: 질문에 답하기 → 나의 가치관 정의 → 매일 돌아보기 (보조 CTA가 여기로 스크롤)
export function FlowSection() {
  return (
    <Section id="flow" title="이렇게 진행돼요" className="bg-secondary/50">
      <ol className="grid gap-4 md:grid-cols-3">
        {flowSteps.map((item) => (
          <li key={item.step} className="rounded-xl border bg-card p-6">
            <p className="text-sm text-muted-foreground">STEP {item.step}</p>
            <p className="mt-1 font-medium">{item.title}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

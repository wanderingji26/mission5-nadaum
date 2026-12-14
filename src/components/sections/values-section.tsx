import { Section } from "@/components/shared/section";
import { values } from "@/lib/content";

// 4. 핵심 가치 카드: 카드를 누르면 설명이 열려요 (기능 소개, 선택 인터랙션)
// TODO(3단계): components/shared/value-card.tsx 를 만들어 재사용 카드로 분리하고 펼치기 구현
export function ValuesSection() {
  return (
    <Section id="values" title="나에게 중요한 가치를 찾아요">
      {values.length === 0 ? (
        <p className="text-center text-muted-foreground">가치 카드가 여기에 들어가요.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {values.map((value) => (
            <li key={value.name} className="rounded-xl border bg-card p-6">
              <p className="font-medium">{value.label}</p>
              <p className="text-sm text-muted-foreground">{value.name}</p>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

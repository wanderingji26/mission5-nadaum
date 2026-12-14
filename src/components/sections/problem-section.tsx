import { Section } from "@/components/shared/section";
import { problems } from "@/lib/content";

// 3. 문제 공감: 기준이 흔들리는 순간 3가지
export function ProblemSection() {
  return (
    <Section id="problem" title="이런 적 있나요?">
      <ul className="grid gap-4 md:grid-cols-3">
        {problems.map((problem) => (
          <li key={problem.title} className="rounded-xl border bg-card p-6">
            <p className="font-medium">{problem.title}</p>
            {/* TODO: 설명 문구 */}
          </li>
        ))}
      </ul>
    </Section>
  );
}

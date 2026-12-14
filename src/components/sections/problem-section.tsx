import { Section } from "@/components/shared/section";
import { InfoCard } from "@/components/shared/info-card";
import { problemSection, problems } from "@/lib/content";

// 3. 문제 공감: 기준이 흔들리는 순간 3가지
export function ProblemSection() {
  return (
    <Section id="problem" title={problemSection.title} description={problemSection.description}>
      <ul className="grid gap-4 md:grid-cols-3">
        {problems.map((problem) => (
          <li key={problem.title}>
            <InfoCard {...problem} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

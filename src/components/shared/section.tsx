import { LeafMark } from "@/components/shared/leaf-mark";
import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  title?: string;
  description?: string;
  className?: string;
  children?: React.ReactNode;
};

// 모든 섹션이 같은 여백과 제목 스타일을 쓰도록 감싸는 컴포넌트예요.
// 제목은 기존 Nadaum 앱처럼 왼쪽 정렬, 잎 표시 + 제목, 그 아래 작은 설명이에요.
export function Section({
  id,
  title,
  description,
  className,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-20 px-5 py-14 md:py-20", className)}
    >
      <div className="mx-auto max-w-5xl">
        {title && (
          <div className="mb-6 md:mb-10">
            <div className="flex items-center gap-2">
              <LeafMark className="size-5 md:size-6" />
              <h2 className="text-[19px] leading-[26px] font-semibold md:text-2xl">
                {title}
              </h2>
            </div>
            {description && (
              <p className="mt-2 text-sm text-muted-foreground md:text-base">
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

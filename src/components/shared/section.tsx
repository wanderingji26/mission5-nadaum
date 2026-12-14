import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  title?: string;
  description?: string;
  className?: string;
  children?: React.ReactNode;
};

// 모든 섹션이 같은 여백과 제목 스타일을 쓰도록 감싸는 컴포넌트예요.
export function Section({ id, title, description, className, children }: SectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-20 px-5 py-16 md:py-24", className)}>
      <div className="mx-auto max-w-5xl">
        {title && (
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
            {description && <p className="mt-3 text-muted-foreground">{description}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

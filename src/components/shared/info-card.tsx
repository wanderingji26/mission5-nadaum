import type { InfoItem } from "@/lib/content";
import { cn } from "@/lib/utils";

type InfoCardProps = InfoItem & {
  eyebrow?: string; // 카드 위 작은 글씨 (예: STEP 1)
  className?: string;
};

// 아이콘 + 제목 + 설명으로 된 카드. 문제 공감, 사용 흐름, 기대효과에서 같이 써요.
export function InfoCard({
  icon: Icon,
  title,
  description,
  eyebrow,
  className,
}: InfoCardProps) {
  return (
    <div
      className={cn(
        "flex h-full flex-col gap-3 rounded-[20px] border bg-card p-5 md:p-6",
        className,
      )}
    >
      <span className="flex size-10 items-center justify-center rounded-full bg-accent text-accent-foreground">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      {eyebrow && (
        <p className="text-xs font-semibold tracking-widest text-accent-foreground">
          {eyebrow}
        </p>
      )}
      <h3 className="text-lg font-semibold leading-snug">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

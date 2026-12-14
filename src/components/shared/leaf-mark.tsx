import { cn } from "@/lib/utils";

// 잎 표시: 기존 Nadaum 앱 아이콘(네이비 바탕 + 세이지 잎)과 같은 모양. 로고와 섹션 제목 앞에 써요.
export function LeafMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("shrink-0 rounded-[28%]", className)}
    >
      <rect width="24" height="24" fill="var(--primary)" />
      <g
        transform="translate(12 12) scale(0.7) translate(-12.5 -11.5)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
      >
        <path
          d="M5 19C5 10 11 5 20 4c-1 9-6 15-15 15z"
          fill="var(--sage)"
          stroke="var(--sage)"
        />
        <path d="M5 19l8-8" fill="none" stroke="var(--primary)" />
      </g>
    </svg>
  );
}

import { cn } from "@/lib/utils";

// 히어로 그림: 기존 Nadaum 앱 홈 화면의 그림(해, 펼친 책 위 새싹)을 그대로 옮겼어요.
// 그림 전용 색(#E8C26A, #EADCC4, #D9C7A6)은 앱에서도 토큰 밖 색이라 그대로 둬요.
export function HeroArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 170"
      aria-hidden="true"
      className={cn("h-auto", className)}
    >
      <g stroke="#E8C26A" strokeWidth="2" strokeLinecap="round">
        <path d="M112 8v10M138 18l-6 8M150 42h-10M86 18l6 8M80 42h10" />
      </g>
      <circle cx="115" cy="42" r="16" fill="var(--sun)" />
      <path
        d="M60 140C70 110 82 80 100 52"
        strokeWidth="2.5"
        fill="none"
        stroke="var(--sage-deep)"
      />
      <g fill="var(--sage)">
        <ellipse
          cx="80"
          cy="100"
          rx="13"
          ry="6"
          transform="rotate(-35 80 100)"
        />
        <ellipse cx="98" cy="86" rx="13" ry="6" transform="rotate(25 98 86)" />
        <ellipse
          cx="88"
          cy="72"
          rx="12"
          ry="5.5"
          transform="rotate(-45 88 72)"
        />
        <ellipse
          cx="104"
          cy="62"
          rx="11"
          ry="5"
          transform="rotate(30 104 62)"
        />
        <ellipse
          cx="70"
          cy="118"
          rx="12"
          ry="5.5"
          transform="rotate(20 70 118)"
        />
      </g>
      <path d="M20 140l52-8 52 8v16l-52-8-52 8z" fill="#EADCC4" />
      <path
        d="M20 136c18-8 36-8 52 0v14c-16-8-34-8-52 0z"
        stroke="#D9C7A6"
        fill="var(--card)"
      />
      <path
        d="M72 136c16-8 34-8 52 0v14c-18-8-36-8-52 0z"
        stroke="#D9C7A6"
        fill="var(--card)"
      />
      <path d="M98 146v20l5-4 5 4v-18" fill="var(--terracotta)" />
    </svg>
  );
}

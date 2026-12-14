// 가치 아이콘: 기존 Nadaum 앱(nadaum-app)의 선 아이콘을 그대로 옮겼어요. 24px, 선 굵기 1.6px.
import type { ReactNode } from "react";

const PATHS: Record<string, ReactNode> = {
  "Radius": (
    <>
      <circle cx="12" cy="12" r="2" />
      <circle cx="12" cy="12" r="5.5" />
      <circle cx="12" cy="12" r="9" />
    </>
  ),
  "Scope": (
    <>
      <path d="M7 17a5 5 0 0 1 10 0z" fill="#F2D78F" stroke="#C9A24A" />
      <path d="M2 17h20" stroke="#52725E" />
      <path d="M12 6v3M5.5 9l2 2M18.5 9l-2 2" stroke="#C9A24A" />
    </>
  ),
  "Familycentrism": (
    <>
      <path d="M3 11l9-7 9 7" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  "Non Sibi": (
    <>
      <path d="M4 14h3l4 2h4a1.5 1.5 0 0 0 0-3h-3" />
      <path d="M7 14v6H4v-6M11 16l6-2.5a1.5 1.5 0 0 1 1.5 2.5L13 20H7" />
      <path d="M14 5.5a2 2 0 0 1 3.5-1.3A2 2 0 0 1 21 5.5c0 2-3.5 4-3.5 4S14 7.5 14 5.5z" />
    </>
  ),
  "Luminance": (
    <>
      <path d="M12 3v3M5 6l2 2M19 6l-2 2" />
      <path d="M8 21l2-9h4l2 9z" />
      <path d="M9 12h6" />
    </>
  ),
  "Agency": (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M15.5 8.5l-2 5-5 2 2-5z" fill="#B96A51" stroke="#263D52" />
    </>
  ),
  "Achievement": (
    <>
      <path d="M3 20l6-10 4 5 3-4 5 9z" />
      <path d="M14 4v6M14 4h4l-1 1.5 1 1.5h-4" />
    </>
  ),
  "Workcentrism": (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 12h18" />
    </>
  ),
  "Affluence": (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.6 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6.5v11" />
    </>
  ),
  "Eudemonia": <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />,
  "Beholderism": (
    <>
      <circle cx="12" cy="7.5" r="3.3" />
      <circle cx="16.5" cy="12" r="3.3" />
      <circle cx="12" cy="16.5" r="3.3" />
      <circle cx="7.5" cy="12" r="3.3" />
    </>
  ),
  "Voice": (
    <>
      <path d="M4 5h16v11H10l-5 4v-4H4z" />
      <path d="M9 10.5h.01M12 10.5h.01M15 10.5h.01" strokeWidth="2.4" />
    </>
  ),
  "Belonging": (
    <>
      <circle cx="8" cy="8" r="3" />
      <circle cx="16" cy="8" r="3" />
      <path d="M2 20c1-3.5 3-5 6-5s5 1.5 6 5M10 20c1-3.5 3-5 6-5s5 1.5 6 5" />
    </>
  ),
  "Place": (
    <>
      <path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z" />
      <circle cx="12" cy="10" r="2.2" />
    </>
  ),
  "Cosmos": <path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6L3.4 9.3l6-.7z" />,
};

export function ValueIcon({ name, className }: { name: string; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}

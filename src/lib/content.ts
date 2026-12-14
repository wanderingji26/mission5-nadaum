// 랜딩페이지 문구와 데이터를 한곳에 모아 둬요.
// 출처: 미션 5 랜딩페이지 기획안 · Nadaum (Claude Doc). 문구는 구현하면서 다듬어요.

export const siteInfo = {
  name: "Nadaum",
  title: "Nadaum · 나답게 살기",
  description: "나답게 사는 기준을 세우고, 매일 그 기준으로 하루를 돌아봐요.",
  githubUrl: "", // TODO: 저장소를 만든 뒤 채우기
};

export const navItems = [
  { label: "소개", href: "#intro" },
  { label: "사용 흐름", href: "#flow" },
  { label: "시작하기", href: "#start" },
] as const;

export const hero = {
  headline: "나를 알아가는 시간, 나답게 살아가는 하루",
  subcopy: "나답게 사는 기준을 세우고, 매일 그 기준으로 하루를 돌아봐요.",
  primaryCta: "나답게 시작하기 알림 받기",
  secondaryCta: "어떻게 진행되나요?",
};

export const problems = [
  { title: "내 기준이 말로 정리돼 있지 않아요", description: "" },
  { title: "돈, 편의, 남의 기대 때문에 기준이 흔들려요", description: "" },
  { title: "책의 도구를 혼자 해 보기 어려워요", description: "" },
];

export type ValueCard = {
  name: string; // 수지 웰치 용어 그대로 (영어)
  label: string; // 한글 이름
  description: string; // 카드를 펼치면 보이는 설명
};

// TODO: 노션 '어떻게 나를 만들 것인가' 정리에서 가치 목록을 옮겨 오기 (15개 전부 또는 대표 6개, 미정)
export const values: ValueCard[] = [];

export const flowSteps = [
  { step: 1, title: "질문에 답하기", description: "" },
  { step: 2, title: "나의 가치관 정의", description: "" },
  { step: 3, title: "매일 돌아보기", description: "" },
];

export const benefits = [
  { title: "나만의 기준 문장", description: "" },
  { title: "하루 돌아보기 기록", description: "" },
  { title: "책의 도구를 실제로 해 보기", description: "" },
];

export const finalCta = {
  headline: "오늘부터 나답게",
  subcopy: "",
};

// 랜딩페이지 문구와 데이터를 한곳에 모아 둬요. 문구 수정은 이 파일에서만 해요.
// 출처: 미션 5 랜딩페이지 기획안 · Nadaum (Claude Doc), 노션 '어떻게 나를 만들 것인가' 정리.
import {
  BookOpen,
  CalendarCheck,
  CircleHelp,
  Compass,
  MessageCircleQuestion,
  PenLine,
  Sparkles,
  Sun,
  Wind,
  type LucideIcon,
} from "lucide-react";

export const siteInfo = {
  name: "Nadaum",
  title: "Nadaum · 나답게 살기",
  description: "나답게 사는 기준을 세우고, 매일 그 기준으로 하루를 돌아봐요.",
  githubUrl: "https://github.com/wanderingji26/mission5-nadaum",
};

// 1. 헤더
export const navItems = [
  { label: "소개", href: "#intro" },
  { label: "사용 흐름", href: "#flow" },
  { label: "시작하기", href: "#start" },
] as const;

export const header = {
  cta: "알림 받기",
  openMenu: "메뉴 열기",
  closeMenu: "메뉴 닫기",
};

// 2. 히어로
export const hero = {
  tagline: "A Little Closer to Myself", // 기존 앱 홈 화면과 같은 한 줄
  headline: "나를 알아가는 시간, 나답게 살아가는 하루",
  subcopy: "나답게 사는 기준을 세우고, 매일 그 기준으로 하루를 돌아봐요.",
  secondaryCta: "어떻게 진행되나요?",
};

// 이메일 폼 (히어로와 최종 CTA에서 같이 써요)
export const emailForm = {
  label: "이메일",
  placeholder: "이메일 주소",
  submit: "나답게 시작하기 알림 받기",
  note: "Nadaum 소식만 보내 드려요.",
  errorEmpty: "이메일 주소를 입력해 주세요.",
  errorInvalid: "이메일 형식이 맞지 않아요. 예: name@example.com",
  successTitle: "알림 신청이 완료됐어요",
  successBody: "Nadaum을 시작할 수 있을 때 가장 먼저 알려 드릴게요.",
};

export type InfoItem = {
  icon: LucideIcon;
  title: string;
  description: string;
};

// 3. 문제 공감
export const problemSection = {
  title: "이런 적 있나요?",
  description: "나답게 살고 싶은데, 막상 기준을 물으면 말문이 막혀요.",
};

export const problems: InfoItem[] = [
  {
    icon: CircleHelp,
    title: "내 기준이 말로 정리돼 있지 않아요",
    description:
      "무엇을 중요하게 여기는지 물으면 막연하게만 떠올라요. 그래서 선택할 때마다 처음부터 고민해요.",
  },
  {
    icon: Wind,
    title: "돈, 편의, 남의 기대 때문에 기준이 흔들려요",
    description:
      "경제적 안정, 편한 길, 남의 기대, 갑작스러운 일. 책에서 말한 '가치관을 무너뜨리는 4가지'가 매일 끼어들어요.",
  },
  {
    icon: BookOpen,
    title: "책의 도구를 혼자 해 보기 어려워요",
    description:
      "식스 스퀘어드, 프루스트 설문 같은 도구는 좋지만, 책을 덮고 나면 혼자 끝까지 해 보기 쉽지 않아요.",
  },
];

// 4. 핵심 가치 카드
export type ValueCard = {
  name: string; // 수지 웰치 용어 그대로 (영어)
  label: string; // 한글 이름
  summary: string; // 카드에 늘 보이는 한 줄
  description: string; // 카드를 펼치면 보이는 설명
};

export const valuesSection = {
  title: "나에게 중요한 가치를 찾아요",
  description: "수지 웰치가 정리한 15가지 핵심 가치를 하나씩 살펴보세요.",
  carouselLabel: "핵심 가치 카드",
  prev: "이전 카드",
  next: "다음 카드",
};

// 수지 웰치의 15가지 핵심 가치 (책에 나온 순서)
export const values: ValueCard[] = [
  {
    name: "Radius",
    label: "레이디어스",
    summary: "세상을 바꾸고 싶은 마음",
    description:
      "사회와 문화에 좋은 영향력을 넓히고 싶은 가치예요. 내 일이 더 많은 사람에게 닿을 때 의미를 느껴요.",
  },
  {
    name: "Scope",
    label: "스코프",
    summary: "새로운 자극을 향한 열망",
    description:
      "새로운 경험과 배움, 도전에서 에너지를 얻어요. 예측 가능한 하루보다 넓고 풍부한 삶을 원해요.",
  },
  {
    name: "Familycentrism",
    label: "패밀리센트리즘",
    summary: "삶의 중력은 가족",
    description:
      "가족이 삶의 중심이에요. 중요한 결정을 할 때 가족과 함께하는 시간과 관계를 가장 먼저 생각해요.",
  },
  {
    name: "Non Sibi",
    label: "논 시비",
    summary: "나보다 타인을 위해",
    description:
      "라틴어로 '나 자신을 위해서가 아니라'라는 뜻이에요. 다른 사람을 돕고 헌신할 때 보람을 느껴요.",
  },
  {
    name: "Luminance",
    label: "루미넌스",
    summary: "빛나는 인정과 명성",
    description:
      "많은 사람에게 알려지고 인정받고 싶은 마음이에요. 스포트라이트 아래에서 힘을 얻어요.",
  },
  {
    name: "Agency",
    label: "에이전시",
    summary: "내 뜻대로 산다",
    description:
      "내 삶의 방향을 스스로 정하고 싶은 마음이에요. 누가 시키는 대로가 아니라, 내가 고른 방식으로 일하고 살 때 힘이 나요.",
  },
  {
    name: "Achievement",
    label: "어치브먼트",
    summary: "정상을 향한 갈증",
    description:
      "눈에 보이는 성과와 성공을 이루고 싶은 마음이에요. 목표를 세우고 결과로 인정받을 때 동기가 커져요.",
  },
  {
    name: "Workcentrism",
    label: "워크센트리즘",
    summary: "일이 곧 삶",
    description:
      "일에서 정체성과 즐거움을 찾아요. 몰입할 수 있는 일이 있을 때 하루가 가장 충실하다고 느껴요.",
  },
  {
    name: "Affluence",
    label: "어플루언스",
    summary: "원하는 만큼의 풍요",
    description:
      "경제적 여유를 중요하게 여기는 가치예요. 사람마다 만족하는 수준이 다르고, 내 기준을 아는 것이 중요해요.",
  },
  {
    name: "Eudemonia",
    label: "유데모니아",
    summary: "잘 먹고 잘 노는 기술",
    description:
      "건강, 여가, 즐거움을 누리는 시간을 지키는 가치예요. 나를 챙기고 기분 좋게 만드는 일이 삶의 중심에 있어요.",
  },
  {
    name: "Beholderism",
    label: "비홀더리즘",
    summary: "보는 즐거움의 미학",
    description:
      "아름다운 것에 끌리는 마음이에요. 공간, 옷차림, 사물이 어떻게 보이는지가 내 기분과 만족을 좌우해요.",
  },
  {
    name: "Voice",
    label: "보이스",
    summary: "세상에 나를 표현하다",
    description:
      "내가 누구인지, 무엇을 믿는지 나만의 방식으로 드러내고 싶은 마음이에요. 창의적인 자기 표현이 중요해요.",
  },
  {
    name: "Belonging",
    label: "빌롱잉",
    summary: "함께일 때 빛나는 사람",
    description:
      "사람들과 이어져 있을 때 행복을 느껴요. 모임과 공동체 안에서 느끼는 유대감이 삶을 단단하게 해 줘요.",
  },
  {
    name: "Place",
    label: "플레이스",
    summary: "내가 사는 곳이 곧 나",
    description:
      "어디에 사는지가 삶의 질을 크게 좌우해요. 날씨, 도시, 환경이 나와 맞는 곳을 찾고 싶어요.",
  },
  {
    name: "Cosmos",
    label: "코스모스",
    summary: "믿음의 질서",
    description:
      "종교나 신념처럼 나보다 큰 질서를 믿는 가치예요. 믿음이 삶의 방향을 잡아 주고 위로가 되어 줘요.",
  },
];

// 5. 사용 흐름
export const flowSection = {
  title: "이렇게 진행돼요",
  description: "세 단계면 충분해요.",
};

export const flowSteps: InfoItem[] = [
  {
    icon: MessageCircleQuestion,
    title: "질문에 답하기",
    description: "AI가 건네는 질문에 편하게 답해요. 책의 도구를 질문 흐름으로 나눠 차례로 진행해요.",
  },
  {
    icon: Compass,
    title: "나의 가치관 정의",
    description: "15가지 가치 중 나에게 맞는 것을 고르고, 나만의 문장으로 정의해요.",
  },
  {
    icon: Sun,
    title: "매일 돌아보기",
    description: "하루를 마치며 오늘이 내 기준과 얼마나 맞았는지 짧게 돌아봐요.",
  },
];

// 6. 기대효과
export const benefitsSection = {
  title: "Nadaum과 함께하면",
  description: "책을 덮은 뒤에도 나다운 기준이 하루에 남아요.",
};

export const benefits: InfoItem[] = [
  {
    icon: PenLine,
    title: "나만의 기준 문장",
    description: "흐릿하던 기준이 문장으로 남아요. 선택이 필요할 때 꺼내 볼 수 있어요.",
  },
  {
    icon: CalendarCheck,
    title: "하루 돌아보기 기록",
    description: "기준과 다르게 산 날을 빨리 알아차리고, 다음 날 다시 맞춰 가요.",
  },
  {
    icon: Sparkles,
    title: "책의 도구를 실제로 해 보기",
    description: "책을 읽고 끝나지 않고, 도구를 내 삶에 직접 적용해요.",
  },
];

// 7. 최종 CTA
export const finalCta = {
  headline: "오늘부터 나답게",
  subcopy: "Nadaum이 열리면 가장 먼저 알려 드릴게요. 이메일만 남겨 주세요.",
};

// 8. 푸터
export const footer = {
  source: "수지 웰치 『어떻게 나를 만들 것인가』의 가치관 도구를 바탕으로 만들었어요.",
  githubLabel: "GitHub 저장소",
  copyright: "© 2026 Nadaum",
};

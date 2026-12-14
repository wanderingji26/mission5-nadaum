@AGENTS.md

# Nadaum 랜딩페이지 (코드잇 스프린트 미션 5)

## 서비스
- **Nadaum (나답게 살기)**: 나답게 사는 기준을 세우고, 매일 그 기준으로 하루를 돌아보는 앱.
- 바탕: 수지 웰치 『어떻게 나를 만들 것인가』의 가치관 도구. 수지 웰치 용어는 영어 원문 그대로 써요.
- 이 저장소는 Nadaum을 소개하는 **랜딩페이지**예요. 방문자가 할 일은 하나, **이메일을 남겨 소식 받기**.
- 기획안: "미션 5 랜딩페이지 기획안 · Nadaum" (Claude Doc). 문구와 섹션 순서는 기획안을 따라요.

## 기술 스택
- Next.js 16 (App Router, `src/` 폴더), TypeScript, React 19
- Tailwind CSS v4 (설정 파일 없음, 테마는 `src/app/globals.css`의 CSS 변수)
- shadcn/ui (new-york 스타일, `components.json`). 새 컴포넌트는 `npx shadcn@latest add <이름>`
- 아이콘: lucide-react
- 배포: Vercel (GitHub 저장소 연결)

## 폴더 구조
```
src/
  app/
    layout.tsx        # 메타데이터, <html lang="ko">
    page.tsx          # 섹션을 기획안 순서대로 조립만 해요
    globals.css       # 디자인 토큰(색, 모서리), Tailwind 테마. 기존 Nadaum 앱 tokens.css와 같은 값
    icon.svg          # 파비콘: 기존 Nadaum 앱과 같은 잎 로고
  components/
    ui/               # shadcn/ui 원본 컴포넌트 (button, card, input, label). 직접 고치기보다 감싸서 써요
    layout/           # site-header, mobile-menu, site-footer
    sections/         # 섹션 1개 = 파일 1개 (hero, problem, values, flow, benefits, final-cta)
    shared/           # 여러 섹션이 같이 쓰는 컴포넌트 (section 래퍼, email-signup-form, info-card, value-card, values-carousel, value-icon, hero-art, leaf-mark)
  lib/
    content.ts        # 모든 문구와 데이터. 문구 수정은 여기서만
    utils.ts          # cn() 헬퍼
```

## 섹션 순서 (기획안 5번)
| # | 섹션 | 파일 | id |
|---|---|---|---|
| 1 | 헤더 | layout/site-header.tsx | |
| 2 | 히어로 (이메일 폼 + 보조 CTA) | sections/hero-section.tsx | `#intro` |
| 3 | 문제 공감 | sections/problem-section.tsx | `#problem` |
| 4 | 핵심 가치 카드 | sections/values-section.tsx | `#values` |
| 5 | 사용 흐름 | sections/flow-section.tsx | `#flow` |
| 6 | 기대효과 | sections/benefits-section.tsx | `#benefits` |
| 7 | 최종 CTA (이메일 폼) | sections/final-cta-section.tsx | `#start` |
| 8 | 푸터 | layout/site-footer.tsx | |

## 디자인 원칙
- 따뜻하고 차분한 톤. 배경은 오프화이트 `#FAF9F6`.
- 색·모서리·글꼴은 기존 Nadaum 앱(nadaum-app)과 맞춰요: 네이비 #263D52 글자·버튼, 세이지 포인트, 카드 모서리 20px, 버튼·입력칸 14px, 누르는 곳 최소 48px.
- 가치 카드 제목은 한글 발음(예: 에이전시)을 크게, 그 밑에 영어 이름 · 뜻풀이(예: Agency · 내 뜻대로 산다)를 작게 써요.
- 화면 분위기는 앱 홈 화면처럼: 기울인 영어 한 줄(A Little Closer to Myself), 왼쪽 정렬, 새싹 그림(hero-art), 섹션 제목 앞 잎 표시(leaf-mark), 가치 카드는 초록·살구색 번갈아, 그림자 없이 평평하게.
- 가치 아이콘(value-icon)과 새싹 그림(hero-art)은 앱 그림을 그대로 옮긴 것이라, 그 안의 색 코드는 예외로 둬요.
- 색은 `globals.css`의 변수(`bg-background`, `text-muted-foreground`, `bg-primary` 등)만 쓰고, 컴포넌트에 색 코드를 직접 쓰지 않아요.
- 섹션 여백과 제목은 `shared/section.tsx`로 통일해요.
- 모서리는 `rounded-xl`(카드), 버튼은 shadcn 기본값.
- 모바일 우선: 기본 스타일은 모바일, `md:`부터 데스크톱.

## 작업 규칙
- 사용자는 코딩 입문 단계예요. 바꾼 내용을 쉬운 한국어로 짧게 설명해 주세요.
- 한 번에 섹션 하나씩 작업하고, 끝나면 `npm run build`와 `npm run lint`로 확인해요.
- 문구는 `lib/content.ts`에만 두고 컴포넌트에 하드코딩하지 않아요.
- 클라이언트 동작이 필요한 컴포넌트에만 `"use client"`를 붙여요 (지금은 email-signup-form, value-card, values-carousel, mobile-menu, label).
- 버튼은 동작(`<button>`), 이동은 링크(`<a>`/`Link`)로 구분해요. 이동 버튼은 `<Button asChild><a/></Button>`.
- 이미지에는 항상 의미 있는 `alt`를 넣어요.
- AI가 만든 코드는 화면에서 직접 확인하고 기획안과 다른 부분을 고쳐요.
- 화면 배치처럼 결정할 사항이 생기면, 선택지를 이미지 시안으로 먼저 보여 주고 사용자가 고르게 해요.
- 이메일은 미션 5에서 **저장하지 않아요** (형식 확인과 완료 메시지만). 저장은 미션 6.

## 미션 5 요구사항 체크리스트
### 1. 기획
- [x] 문제 → 해결 → 기대효과, 타깃, CTA, 섹션 순서 (기획안)
### 2. 프로젝트와 AI 작업 맥락
- [x] Next.js App Router 프로젝트
- [x] shadcn/ui + Tailwind CSS 적용
- [x] CLAUDE.md 작성
### 3. 화면 구현
- [x] 섹션별 컴포넌트 구현 (8개 섹션, 가치 카드 15개, 문구는 content.ts)
- [x] 버튼·카드 등 반복 UI를 재사용 컴포넌트로 (info-card, value-card, email-signup-form)
- [x] 색·타이포·여백·모서리 일관 적용 (globals.css 변수, section 래퍼, rounded-xl)
- [ ] (Figma 시안이 생기면) 시안과 비교해 보정
### 4. 반응형과 인터랙션
- [ ] 모바일·데스크톱에서 잘리거나 겹치지 않음 (반응형 클래스 적용, 실제 화면 확인은 남음)
- [x] 필수 인터랙션: 이메일 폼 형식 확인 + 완료 메시지
- [x] 선택: 가치 카드 펼치기(PC), 옆으로 넘기는 가치 카드(휴대폰), 부드러운 스크롤(`scroll-behavior: smooth`), 모바일 메뉴
### 5. 품질 점검
- [x] 이미지 alt, 버튼/링크 구분 (지금은 이미지 없음, 아이콘은 aria-hidden)
- [x] 페이지 제목·설명 메타데이터 (기본값)
- [ ] 깨진 링크, 누락 이미지, 콘솔 에러 없음
- [ ] 모바일·데스크톱에서 CTA까지 흐름 직접 점검
### 6. 배포
- [x] GitHub 공개 저장소 (wanderingji26/mission5-nadaum)
- [ ] Vercel 배포, 재배포 흐름 확인
- [ ] README: 서비스 소개, 기술 스택, 구현한 인터랙션, 배포 URL
### 심화 (선택)
- [ ] 오픈그래프 이미지·메타데이터
- [ ] Lighthouse 점검
- [ ] 스크롤 애니메이션

## 제출
- 마감: 2026-12-18(금)
- 제출물: GitHub 저장소 URL, Vercel 배포 URL

# Nadaum 랜딩페이지

나답게 사는 기준을 세우고, 매일 그 기준으로 하루를 돌아보는 앱 **Nadaum**의 소개 페이지예요. (코드잇 스프린트 미션 5)

- 배포 URL: https://mission-nadaum.vercel.app
- GitHub: https://github.com/wanderingji26/mission5-nadaum

## 기술 스택
- Next.js (App Router), TypeScript
- Tailwind CSS v4
- shadcn/ui

## 구현한 인터랙션
- **이메일 알림 신청 (필수):** 히어로와 마지막 섹션의 폼에서 이메일 형식을 확인해요. 비어 있거나 형식이 틀리면 안내 문구를, 맞으면 완료 메시지를 보여 줘요. (미션 5에서는 저장하지 않아요)
- **가치 카드:** PC에서는 카드를 누르면 설명이 열리고 닫혀요. 휴대폰에서는 카드를 옆으로 넘겨 보고, 화살표 버튼으로도 움직일 수 있어요.
- **모바일 메뉴:** 작은 화면에서 메뉴 버튼으로 메뉴를 열고 닫아요.
- **부드러운 스크롤:** 메뉴와 '어떻게 진행되나요?' 버튼을 누르면 해당 섹션으로 부드럽게 이동해요.

## 실행 방법
```bash
npm install
npm run dev
```
브라우저에서 http://localhost:3000 을 열어요.

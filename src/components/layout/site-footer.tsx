import { siteInfo } from "@/lib/content";

// 8. 푸터: 서비스 이름, 출처(수지 웰치의 책), 깃허브 링크
export function SiteFooter() {
  return (
    <footer className="border-t px-5 py-10 text-sm text-muted-foreground">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 md:flex-row md:justify-between">
        <p>{siteInfo.name}</p>
        <p>수지 웰치 『어떻게 나를 만들 것인가』의 가치관 도구를 바탕으로 만들었어요.</p>
        {/* TODO: siteInfo.githubUrl을 채운 뒤 깃허브 링크 추가 */}
      </div>
    </footer>
  );
}

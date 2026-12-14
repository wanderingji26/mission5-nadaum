import { footer, siteInfo } from "@/lib/content";

// 8. 푸터: 서비스 이름, 출처(수지 웰치의 책), 깃허브 링크
export function SiteFooter() {
  return (
    <footer className="border-t px-5 py-10 text-sm text-muted-foreground">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1">
          <p className="font-semibold text-foreground">{siteInfo.name}</p>
          <p>{footer.source}</p>
        </div>
        <div className="flex flex-col gap-1 md:items-end">
          <a
            href={siteInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:text-foreground hover:underline"
          >
            {footer.githubLabel}
          </a>
          <p>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}

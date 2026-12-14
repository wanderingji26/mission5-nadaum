import { Button } from "@/components/ui/button";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { LeafMark } from "@/components/shared/leaf-mark";
import { header, navItems, siteInfo } from "@/lib/content";

// 1. 헤더: 로고, 메뉴(소개 · 사용 흐름 · 시작하기), 오른쪽 '알림 받기' 버튼(최종 CTA로 이동)
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
      <div className="relative mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5">
        <a
          href="#intro"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight"
        >
          <LeafMark className="size-8" />
          {siteInfo.name}
        </a>
        <nav aria-label="주요 메뉴" className="hidden gap-8 text-sm md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-muted-foreground hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <Button asChild size="sm">
            <a href="#start">{header.cta}</a>
          </Button>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

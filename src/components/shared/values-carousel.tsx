"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { values, valuesSection } from "@/lib/content";
import { cn } from "@/lib/utils";
import { ValueIcon } from "@/components/shared/value-icon";

const GAP = 12; // 카드 사이 간격(px). 아래 gap-3과 같아요.

// 휴대폰 화면 전용: 가치 카드를 옆으로 넘겨 봐요 (시안 C).
// 손가락으로 넘기거나, 아래 화살표 버튼으로 한 장씩 움직여요.
export function ValuesCarousel() {
  const listRef = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);

  // 카드 한 장의 폭(간격 포함)을 구해요.
  function cardStep() {
    const first = listRef.current?.firstElementChild as HTMLElement | null;
    return first ? first.offsetWidth + GAP : 1;
  }

  // 스크롤 위치로 지금 몇 번째 카드인지 계산해요.
  function handleScroll() {
    const list = listRef.current;
    if (!list) return;
    const index = Math.round(list.scrollLeft / cardStep());
    setCurrent(Math.min(Math.max(index, 0), values.length - 1));
  }

  function goTo(index: number) {
    listRef.current?.scrollTo({ left: index * cardStep(), behavior: "smooth" });
  }

  return (
    <div className="md:hidden">
      <ul
        ref={listRef}
        onScroll={handleScroll}
        aria-label={valuesSection.carouselLabel}
        className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {values.map((value, index) => (
          <li
            key={value.name}
            aria-label={`${index + 1} / ${values.length}`}
            className="w-[82%] shrink-0 snap-start"
          >
            <div
              className={cn(
                "flex h-full flex-col gap-2 rounded-2xl p-5",
                index % 2 === 0 ? "bg-secondary" : "bg-terracotta-tint",
              )}
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-card text-foreground">
                <ValueIcon name={value.name} className="size-6" />
              </span>
              <p className="mt-2 text-xl font-semibold">{value.label}</p>
              <p className="text-sm text-muted-foreground">
                {value.name} · {value.summary}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {value.description}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center justify-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={valuesSection.prev}
          disabled={current === 0}
          onClick={() => goTo(current - 1)}
        >
          <ChevronLeft aria-hidden="true" />
        </Button>
        <div className="flex flex-col items-center gap-2">
          <div className="flex gap-1.5" aria-hidden="true">
            {values.map((value, index) => (
              <span
                key={value.name}
                className={cn(
                  "size-1.5 rounded-full bg-border",
                  index === current && "bg-primary",
                )}
              />
            ))}
          </div>
          <p className="text-xs text-muted-foreground" aria-live="polite">
            {current + 1} / {values.length}
          </p>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={valuesSection.next}
          disabled={current === values.length - 1}
          onClick={() => goTo(current + 1)}
        >
          <ChevronRight aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}

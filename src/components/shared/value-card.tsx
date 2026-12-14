"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { ValueCard as ValueCardData } from "@/lib/content";
import { cn } from "@/lib/utils";
import { ValueIcon } from "@/components/shared/value-icon";

// 선택 인터랙션: 가치 카드 펼치기. 카드(버튼)를 누르면 설명이 열리고, 다시 누르면 닫혀요.
export function ValueCard({ name, label, summary, description }: ValueCardData) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="h-full rounded-xl border bg-card transition-colors hover:border-ring/60">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-start justify-between gap-4 rounded-xl p-6 text-left outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        <span className="flex items-start gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-foreground"><ValueIcon name={name} className="size-6" /></span>
          <span className="flex flex-col gap-1">
          <span className="text-lg font-semibold">{label}</span>
          <span className="text-sm text-muted-foreground">
            {name} · {summary}
          </span>
          </span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={cn("mt-1 size-5 shrink-0 text-muted-foreground transition-transform", open && "rotate-180")}
        />
      </button>
      <div id={panelId} hidden={!open} className="px-6 pb-6">
        <p className="border-t pt-4 text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}

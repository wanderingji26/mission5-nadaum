"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { header, navItems } from "@/lib/content";

// 선택 인터랙션: 모바일 메뉴. 작은 화면에서만 보이고, 버튼을 누르면 메뉴가 열려요.
export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? header.closeMenu : header.openMenu}
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </Button>
      <nav
        id="mobile-menu"
        aria-label="모바일 메뉴"
        hidden={!open}
        className="absolute inset-x-0 top-16 border-b bg-background px-5 py-3 shadow-sm"
      >
        <ul className="flex flex-col">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-base text-muted-foreground hover:text-foreground"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

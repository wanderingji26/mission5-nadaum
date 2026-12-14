import type { Metadata } from "next";
import "./globals.css";
import { siteInfo } from "@/lib/content";

export const metadata: Metadata = {
  title: siteInfo.title,
  description: siteInfo.description,
  // TODO(심화): openGraph 이미지와 설명 추가
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

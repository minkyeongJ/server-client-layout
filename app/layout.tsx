import "./globals.css";
import { ReactNode } from "react";
import { cookies } from "next/headers";

/**
 * 🟦 ROOT LAYOUT (서버 컴포넌트)
 *
 * ✅ 순수 CSS + 서버 렌더링만으로 FOUC 완전 방지!
 * - JavaScript 없이 CSS 변수와 서버사이드 쿠키 읽기만 사용
 * - 초기 렌더링부터 올바른 테마가 적용됨
 * - CSS transition으로 부드러운 테마 전환
 * - 시스템 다크모드도 자동 감지 (prefers-color-scheme)
 */

export default function RootLayout({ children }: { children: ReactNode }) {
  // 서버에서 렌더링되는 것을 확인
  console.log("[SERVER] 🟦 RootLayout 렌더링 - 순수 CSS 테마 시스템");

  // 🎯 서버사이드에서 테마 쿠키 읽기 (FOUC 방지의 핵심!)
  const cookieStore = cookies();
  const themeCookie = cookieStore.get("theme");
  const initialTheme = (themeCookie?.value as "light" | "dark") || "light";

  console.log("[SERVER] 🟦 서버에서 읽은 테마:", initialTheme);
  console.log("[SERVER] 🟦 HTML 클래스:", `theme-${initialTheme}`);

  return (
    <html lang="ko" className={`theme-${initialTheme}`}>
      <head>
        <title>Server vs Client Components - 순수 CSS 테마</title>
        <meta
          name="description"
          content="JavaScript 없이 CSS만으로 FOUC 방지"
        />
      </head>
      <body>
        <div className="component-badge">
          <span className="badge badge-server">🟦 Server Component</span>
          <span className="component-info">
            app/layout.tsx - 순수 CSS 테마 (현재: {initialTheme})
          </span>
        </div>
        {children}
      </body>
    </html>
  );
}

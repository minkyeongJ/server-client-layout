import { ReactNode } from "react";
import { cookies } from "next/headers";
import PostsProvider from "./_components/PostsProvider";
import ThemeProvider from "./_components/ThemeProvider";

/**
 * 🟦 MAIN LAYOUT (서버 컴포넌트)
 *
 * ✅ 메인 레이아웃 + Multiple Context Providers + 패러럴 라우트
 * - 서버 컴포넌트로 구성
 * - 서버에서 테마 쿠키 읽어서 ThemeProvider에 전달
 * - ThemeProvider + PostsProvider 감싸기
 * - 패러럴 라우트 슬롯 지원 (@modal)
 * - 하위 컴포넌트들이 모든 Context 접근 가능
 */

export default function MainLayout({
  children,
  modal,
}: {
  children: ReactNode;
  modal: ReactNode; // @modal 슬롯
}) {
  // 서버에서 렌더링되는 것을 확인
  console.log("[SERVER] 🟦 MainLayout 렌더링 - 서버에서 실행됨");

  // 서버사이드에서 테마 쿠키 읽기 (ThemeProvider에 전달)
  const cookieStore = cookies();
  const themeCookie = cookieStore.get("theme");
  const initialTheme = (themeCookie?.value as "light" | "dark") || "light";

  console.log("[SERVER] 🟦 MainLayout에서 읽은 테마:", initialTheme);
  console.log(
    "[SERVER] 🔍 Modal 슬롯 상태:",
    modal ? "모달 있음" : "모달 없음",
    modal
  );

  return (
    <div>
      <div className="component-badge">
        <span className="badge badge-server">🟦 Server Component</span>
        <span className="component-info">
          app/(main)/layout.tsx - 메인 레이아웃 + 패러럴 라우트 (테마:{" "}
          {initialTheme})
        </span>
      </div>

      <main className="container">
        <ThemeProvider initialTheme={initialTheme}>
          <PostsProvider>
            <div className="main-content">
              {children}
              {/* 모달 슬롯 디버깅 */}
              {modal ? (
                <div>
                  <div
                    style={{
                      position: "fixed",
                      top: "10px",
                      right: "10px",
                      background: "red",
                      color: "white",
                      padding: "5px 10px",
                      borderRadius: "4px",
                      zIndex: 9999,
                      fontSize: "12px",
                    }}
                  >
                    🔍 모달 렌더링 중
                  </div>
                  {modal}
                </div>
              ) : (
                <div
                  style={{
                    position: "fixed",
                    top: "10px",
                    right: "10px",
                    background: "blue",
                    color: "white",
                    padding: "5px 10px",
                    borderRadius: "4px",
                    zIndex: 9999,
                    fontSize: "12px",
                  }}
                >
                  🔍 모달 없음
                </div>
              )}
            </div>
          </PostsProvider>
        </ThemeProvider>
      </main>
    </div>
  );
}

import { NextResponse } from "next/server";
import { cookies } from "next/headers";

/**
 * 🌐 THEME API ROUTE HANDLER
 *
 * ✅ 다크모드/라이트모드 테마 관리 API
 * - GET: 현재 테마 설정 조회
 * - POST: 테마 설정 변경 (쿠키 저장)
 */

export type Theme = "light" | "dark";

// 기본 테마 설정
const DEFAULT_THEME: Theme = "light";

// 현재 테마 조회
export async function GET() {
  console.log("[SERVER] 🌐 GET /api/theme - 테마 조회 라우트 핸들러 실행");

  const cookieStore = cookies();
  const themeCookie = cookieStore.get("theme");
  const currentTheme: Theme = (themeCookie?.value as Theme) || DEFAULT_THEME;

  console.log("[SERVER] 🌐 현재 테마:", currentTheme);

  return NextResponse.json({
    success: true,
    data: {
      theme: currentTheme,
      timestamp: new Date().toISOString(),
    },
  });
}

// 테마 변경
export async function POST(request: Request) {
  console.log("[SERVER] 🌐 POST /api/theme - 테마 변경 라우트 핸들러 실행");

  try {
    const body = await request.json();
    const { theme }: { theme: Theme } = body;

    // 유효한 테마인지 확인
    if (!["light", "dark"].includes(theme)) {
      throw new Error('Invalid theme. Must be "light" or "dark"');
    }

    console.log("[SERVER] 🌐 테마 변경 요청:", theme);

    // 쿠키에 테마 저장 (30일)
    const response = NextResponse.json({
      success: true,
      data: {
        theme,
        message: `테마가 ${
          theme === "dark" ? "다크모드" : "라이트모드"
        }로 변경되었습니다.`,
      },
    });

    response.cookies.set("theme", theme, {
      maxAge: 30 * 24 * 60 * 60, // 30일
      httpOnly: false, // 클라이언트에서도 접근 가능
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });

    console.log("[SERVER] 🌐 테마 변경 완료:", theme);

    return response;
  } catch (error) {
    console.error("[SERVER] ❌ 테마 변경 실패:", error);

    return NextResponse.json(
      { success: false, error: "테마 변경에 실패했습니다." },
      { status: 400 }
    );
  }
}

// 서버 컴포넌트에서 직접 사용할 수 있는 함수 (내부 함수)
export async function getThemeData(): Promise<{
  theme: Theme;
  timestamp: string;
}> {
  console.log("[SERVER] 🔄 getThemeData - 내부 함수 호출");

  const cookieStore = cookies();
  const themeCookie = cookieStore.get("theme");
  const currentTheme: Theme = (themeCookie?.value as Theme) || DEFAULT_THEME;

  return {
    theme: currentTheme,
    timestamp: new Date().toISOString(),
  };
}

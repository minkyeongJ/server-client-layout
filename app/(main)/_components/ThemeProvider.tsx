"use client";
import {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  ReactNode,
} from "react";

/**
 * 🟢 THEME PROVIDER (클라이언트 Context) - 매끄러운 최적화 버전
 *
 * ✅ 완벽한 사용자 경험!
 * - 즉시 반응: 클릭 즉시 테마 변경 (로딩 표시 없음)
 * - 백그라운드 동기화: 눈에 띄지 않는 서버 저장
 * - Debounce 처리: 빠른 연속 클릭 시 마지막 요청만 처리
 * - 에러 시에만 표시: 평상시에는 완전히 투명한 동작
 */

export type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  loading: boolean;
  error: string | null;
  toggleTheme: () => Promise<void>;
  setTheme: (theme: Theme) => Promise<void>;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function useThemeContext() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useThemeContext must be used within ThemeProvider");
  }
  return context;
}

interface ThemeProviderProps {
  children: ReactNode;
  initialTheme: Theme; // 서버에서 전달받은 초기 테마
}

export default function ThemeProvider({
  children,
  initialTheme,
}: ThemeProviderProps) {
  console.log(
    "[CLIENT] 🟢 ThemeProvider (매끄러운 최적화) - 백그라운드 동기화"
  );
  console.log("[CLIENT] 🟢 서버에서 전달받은 테마:", initialTheme);

  // API 상태 관리
  const [theme, setThemeState] = useState<Theme>(initialTheme);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 🎯 DOM에 테마 클래스 즉시 적용 (눈에 보이는 변화)
  const applyThemeToDOM = useCallback((newTheme: Theme) => {
    const root = document.documentElement;
    root.classList.remove("theme-light", "theme-dark");
    root.classList.add(`theme-${newTheme}`);
    console.log("[CLIENT] 🟢 즉시 테마 적용:", `theme-${newTheme}`);
  }, []);

  // 🕒 Debounced API 호출 (연속 클릭 최적화)
  const debouncedSyncTimeout = useRef<NodeJS.Timeout | null>(null);

  const syncWithServer = useCallback(async (newTheme: Theme) => {
    try {
      const response = await fetch("/api/theme", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ theme: newTheme }),
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error("서버 동기화 실패");
      }

      console.log("[CLIENT] 🟢 백그라운드 동기화 완료");
      setError(null); // 성공 시 에러 제거
    } catch (err) {
      console.error("[CLIENT] ❌ 백그라운드 동기화 실패:", err);
      setError(err instanceof Error ? err.message : "동기화 실패");

      // 에러 시에도 사용자가 설정한 테마는 유지 (롤백하지 않음)
      // 다음 페이지 로드 시 서버 테마로 복구됨
    }
  }, []);

  // 🚀 매끄러운 테마 변경 (즉시 반응 + 백그라운드 동기화)
  const setTheme = useCallback(
    async (newTheme: Theme) => {
      console.log("[CLIENT] 🟢 매끄러운 테마 변경:", newTheme);

      // 1️⃣ 즉시 UI 업데이트 (사용자가 보는 변화)
      setThemeState(newTheme);
      applyThemeToDOM(newTheme);

      // 2️⃣ 이전 debounce 취소
      if (debouncedSyncTimeout.current) {
        clearTimeout(debouncedSyncTimeout.current);
      }

      // 3️⃣ 300ms 후 서버 동기화 (빠른 연속 클릭 방지)
      debouncedSyncTimeout.current = setTimeout(() => {
        setLoading(true);
        syncWithServer(newTheme).finally(() => {
          setLoading(false);
        });
      }, 300);
    },
    [applyThemeToDOM, syncWithServer]
  );

  // 테마 토글 함수
  const toggleTheme = useCallback(async () => {
    const newTheme = theme === "light" ? "dark" : "light";
    await setTheme(newTheme);
  }, [theme, setTheme]);

  const value: ThemeContextType = {
    theme,
    loading,
    error,
    toggleTheme,
    setTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      <div className="component-badge">
        <span className="badge badge-context">🟢 Context Provider</span>
        <span className="component-info">
          ThemeProvider (매끄러운) - 현재: {theme}
          {/* 로딩은 숨김, 에러만 표시 */}
          {error && ` ⚠️ ${error}`}
        </span>
      </div>
      {children}
    </ThemeContext.Provider>
  );
}

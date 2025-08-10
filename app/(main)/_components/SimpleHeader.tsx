"use client";
import { useThemeContext } from "./ThemeProvider";

/**
 * 🟢 SIMPLE HEADER (간단한 헤더) - 매끄러운 버전
 *
 * ✅ 버벅임 없는 매끄러운 테마 토글
 * - 즉시 반응하는 테마 변경 (로딩 표시 최소화)
 * - 에러 시에만 표시 (평상시 완전히 자연스러움)
 * - 백그라운드 동기화 (사용자에게 투명)
 */

export default function SimpleHeader() {
  console.log("[CLIENT] 🟢 SimpleHeader 렌더링 - 브라우저에서 실행됨");

  const { theme, loading, error, toggleTheme } = useThemeContext();

  return (
    <header
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        color: "white",
        padding: "2rem",
        borderRadius: "8px",
        marginBottom: "2rem",
        position: "relative",
      }}
    >
      <div className="component-badge" style={{ marginBottom: "1rem" }}>
        <span
          className="badge badge-client"
          style={{ background: "rgba(255,255,255,0.2)" }}
        >
          🟢 Client Component
        </span>
        <span
          className="component-info"
          style={{ color: "rgba(255,255,255,0.8)" }}
        >
          헤더 + 매끄러운 테마 토글
        </span>
      </div>

      {/* 헤더 콘텐츠 */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        {/* 제목 */}
        <div>
          <h1
            style={{
              margin: "0 0 0.5rem",
              fontSize: "2.5rem",
              fontWeight: "bold",
            }}
          >
            Next.js App Router 예제
          </h1>
          <p style={{ margin: 0, fontSize: "1.125rem", opacity: 0.9 }}>
            매끄러운 하이브리드 최적화 테마 시스템
          </p>
        </div>

        {/* 다크모드 토글 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              fontSize: "0.875rem",
              opacity: 0.9,
              textAlign: "center",
            }}
          >
            {theme === "dark" ? "🌙 다크모드" : "☀️ 라이트모드"}
            {/* 에러 시에만 표시 */}
            {error && (
              <div
                style={{
                  color: "#ffcdd2",
                  fontSize: "0.75rem",
                  marginTop: "0.25rem",
                }}
              >
                ⚠️ {error}
              </div>
            )}
          </div>

          {/* 커스텀 토글 버튼 */}
          <button
            onClick={toggleTheme}
            disabled={false} // 로딩 중에도 클릭 가능 (즉시 반응)
            className="theme-toggle"
            style={{
              backgroundColor: "rgba(255,255,255,0.2)",
              border: "2px solid rgba(255,255,255,0.3)",
              opacity: 1, // 항상 활성화 상태
              cursor: "pointer",
              transition: "transform 0.1s ease", // 클릭 피드백만
            }}
            title={`${theme === "dark" ? "라이트모드" : "다크모드"}로 변경`}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = "scale(0.95)";
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = "scale(1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            <span className="theme-toggle-icon">☀️</span>
            <div
              className="theme-toggle-slider"
              style={{
                backgroundColor: "white",
                color: theme === "dark" ? "#1a1a1a" : "#f59e0b",
                transform:
                  theme === "dark" ? "translateX(30px)" : "translateX(0)",
                transition: "transform 0.3s ease", // 부드러운 슬라이더 이동
              }}
            >
              {theme === "dark" ? "🌙" : "☀️"}
            </div>
            <span className="theme-toggle-icon">🌙</span>
          </button>

          {/* 간단한 토글 버튼 (대안) */}
          <button
            onClick={toggleTheme}
            disabled={false} // 로딩 중에도 클릭 가능
            className="btn"
            style={{
              background: "rgba(255,255,255,0.2)",
              border: "2px solid rgba(255,255,255,0.3)",
              fontSize: "0.75rem",
              padding: "0.25rem 0.75rem",
              opacity: 1, // 항상 활성화
              cursor: "pointer",
              transition: "transform 0.1s ease",
            }}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = "scale(0.95)";
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = "scale(1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            {theme === "dark" ? "☀️ 라이트" : "🌙 다크"}
          </button>
        </div>
      </div>

      {/* 테마 정보 - 매끄러운 최적화 방식 설명 */}
      <div
        style={{
          marginTop: "1.5rem",
          padding: "1rem",
          background: "rgba(255,255,255,0.1)",
          borderRadius: "6px",
          fontSize: "0.875rem",
          lineHeight: "1.6",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1rem",
          }}
        >
          <div>
            <strong>⚡ 매끄러운 최적화:</strong>
            <ul style={{ marginLeft: "1rem", marginTop: "0.5rem" }}>
              <li>즉시 반응: 클릭 시 0ms 테마 변경</li>
              <li>백그라운드: 눈에 띄지 않는 서버 동기화</li>
              <li>Debounce: 연속 클릭 시 최적화</li>
            </ul>
          </div>
          <div>
            <strong>🎯 사용자 경험:</strong>
            <ul style={{ marginLeft: "1rem", marginTop: "0.5rem" }}>
              <li>로딩 표시 없음 (버벅임 제거)</li>
              <li>에러 시에만 알림</li>
              <li>완전히 자연스러운 동작</li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}

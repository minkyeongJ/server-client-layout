import ClientExample from "./_components/ClientExample";
import ServerExample from "./_components/ServerExample";
import SimpleHeader from "./_components/SimpleHeader";

/**
 * 🟦 HOME PAGE (서버 컴포넌트)
 *
 * ✅ 라우트 핸들러 + 테마 + 서버/클라이언트 통합 예제
 * - 왼쪽: 클라이언트 컴포넌트 (Context API + 라우트 핸들러 호출)
 * - 오른쪽: 서버 컴포넌트 (내부 함수 직접 호출)
 * - 헤더: 다크모드 토글 (라우트 핸들러 + 쿠키)
 * - 동일한 데이터 소스, 다른 접근 방식
 */

export default async function HomePage() {
  // 서버에서 렌더링되는 것을 확인
  console.log("[SERVER] 🟦 HomePage 렌더링 - 서버에서 실행됨");

  return (
    <div>
      <div className="component-badge">
        <span className="badge badge-server">🟦 Server Component</span>
        <span className="component-info">
          app/(main)/page.tsx - 메인 페이지
        </span>
      </div>

      {/* 헤더 */}
      <SimpleHeader />

      {/* 설명 */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "2rem",
          padding: "1.5rem",
          backgroundColor: "var(--bg-secondary)",
          borderRadius: "8px",
          border: "1px solid var(--border-color)",
        }}
      >
        <h2>🚀 라우트 핸들러 + 다크모드 + 서버/클라이언트 컴포넌트</h2>
        <p>
          <strong>동일한 데이터 소스</strong>를 서로 다른 방식으로 활용하는
          완전한 예제입니다!
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1rem",
            marginTop: "1rem",
            fontSize: "0.875rem",
          }}
        >
          <div>
            <h4 style={{ color: "var(--success-color)" }}>
              🟢 클라이언트 방식
            </h4>
            <p>Context API → fetch() → 라우트 핸들러</p>
          </div>
          <div>
            <h4 style={{ color: "var(--primary-color)" }}>🟦 서버 방식</h4>
            <p>서버 컴포넌트 → 내부 함수 직접 호출</p>
          </div>
          <div>
            <h4 style={{ color: "var(--warning-color)" }}>🎨 다크모드</h4>
            <p>쿠키 저장 → CSS 변수 → 실시간 적용</p>
          </div>
        </div>
        <p
          style={{
            fontSize: "0.875rem",
            color: "var(--text-secondary)",
            marginTop: "1rem",
          }}
        >
          💡 개발자 도구 콘솔과 네트워크 탭을 열어서 동작을 확인해보세요
        </p>
      </div>

      {/* 메인 콘텐츠: 왼쪽 클라이언트, 오른쪽 서버 */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "2rem",
          marginBottom: "2rem",
        }}
      >
        {/* 왼쪽: 클라이언트 컴포넌트 + Context API */}
        <ClientExample />

        {/* 오른쪽: 서버 컴포넌트 + 내부 함수 */}
        <ServerExample />
      </div>

      {/* 종합 설명 */}
      <div
        style={{
          background:
            "linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-tertiary) 100%)",
          border: "1px solid var(--border-color)",
          borderRadius: "8px",
          padding: "2rem",
        }}
      >
        <h3>🔄 완전한 Next.js App Router 예제</h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "2rem",
            marginTop: "1.5rem",
          }}
        >
          {/* 클라이언트 흐름 */}
          <div>
            <h4 style={{ color: "var(--success-color)", marginBottom: "1rem" }}>
              🟢 클라이언트 데이터 흐름
            </h4>
            <div style={{ fontSize: "0.875rem", lineHeight: "1.6" }}>
              <p>
                <strong>1️⃣ Context Provider</strong>
                <br />
                PostsProvider + ThemeProvider
              </p>
              <p>
                <strong>2️⃣ fetch() 호출</strong>
                <br />
                브라우저에서 HTTP 요청
              </p>
              <p>
                <strong>3️⃣ 라우트 핸들러</strong>
                <br />
                /api/posts, /api/theme 실행
              </p>
              <p>
                <strong>4️⃣ 실시간 업데이트</strong>
                <br />
                사용자 액션으로 즉시 반영
              </p>
            </div>
          </div>

          {/* 서버 흐름 */}
          <div>
            <h4 style={{ color: "var(--primary-color)", marginBottom: "1rem" }}>
              🟦 서버 데이터 흐름
            </h4>
            <div style={{ fontSize: "0.875rem", lineHeight: "1.6" }}>
              <p>
                <strong>1️⃣ 내부 함수 호출</strong>
                <br />
                getPostsData(), getThemeData()
              </p>
              <p>
                <strong>2️⃣ 서버에서 처리</strong>
                <br />
                HTTP 요청 없이 직접 접근
              </p>
              <p>
                <strong>3️⃣ 쿠키 읽기</strong>
                <br />
                cookies() 함수로 테마 확인
              </p>
              <p>
                <strong>4️⃣ HTML에 포함</strong>
                <br />
                초기 렌더링 시 데이터 삽입
              </p>
            </div>
          </div>

          {/* 테마 흐름 */}
          <div>
            <h4 style={{ color: "var(--warning-color)", marginBottom: "1rem" }}>
              🎨 테마 관리 흐름
            </h4>
            <div style={{ fontSize: "0.875rem", lineHeight: "1.6" }}>
              <p>
                <strong>1️⃣ 토글 버튼</strong>
                <br />
                헤더에서 사용자 클릭
              </p>
              <p>
                <strong>2️⃣ API 호출</strong>
                <br />
                POST /api/theme
              </p>
              <p>
                <strong>3️⃣ 쿠키 저장</strong>
                <br />
                서버에서 30일간 저장
              </p>
              <p>
                <strong>4️⃣ CSS 적용</strong>
                <br />
                DOM 클래스 + CSS 변수
              </p>
            </div>
          </div>
        </div>

        {/* 핵심 포인트 */}
        <div
          style={{
            marginTop: "1.5rem",
            padding: "1rem",
            backgroundColor: "var(--bg-color)",
            borderRadius: "6px",
            border: "1px solid var(--border-light)",
          }}
        >
          <h4>⚡ 핵심 학습 포인트</h4>
          <ul style={{ fontSize: "0.875rem", marginLeft: "1.5rem" }}>
            <li>
              <strong>라우트 핸들러:</strong> 클라이언트와 서버에서 다른
              방식으로 호출
            </li>
            <li>
              <strong>Context API:</strong> 클라이언트 상태 관리 + 실시간
              업데이트
            </li>
            <li>
              <strong>쿠키 활용:</strong> 서버와 클라이언트 간 테마 상태 공유
            </li>
            <li>
              <strong>CSS 변수:</strong> 테마 전환 시 부드러운 애니메이션
            </li>
            <li>
              <strong>하이브리드 구조:</strong> 각 방식의 장점을 상황에 맞게
              활용
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

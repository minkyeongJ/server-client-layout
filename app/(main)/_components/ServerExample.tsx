import Link from "next/link";
import {
  getPostsData,
  getPostsStatsData,
  executeScenario,
} from "@/app/api/posts/route";
import { getThemeData } from "@/app/api/theme/route";
import { PostsService, PostsScenarios } from "@/app/services/postsService";

/**
 * 🟦 SERVER EXAMPLE COMPONENT - Service Layer 직접 사용
 *
 * ✅ 서버 컴포넌트에서 시나리오 관리
 * - Service Layer 직접 접근 (HTTP 오버헤드 없음)
 * - 시나리오별 비즈니스 로직 실행
 * - Route Handler 내부 함수 + Service Layer 병행 사용
 * - 서버사이드 데이터 페칭
 */

export default async function ServerExample() {
  console.log(
    "[SERVER] 🟦 ServerExample (Service Layer 직접 사용) - 시나리오 관리"
  );

  try {
    // 🔧 Service Layer 직접 사용 (최고 성능)
    const postsResponse = await PostsService.getPosts();
    const statsData = await PostsService.getStats();
    const themeData = await getThemeData();

    // 🎯 서버 컴포넌트에서 시나리오 실행 예시
    const migrationResult = await PostsScenarios.migrationScenario();

    console.log("[SERVER] 🟦 Service Layer 데이터 로드 완료");
    console.log("[SERVER] 🟦 게시물:", postsResponse.data.length, "개");
    console.log("[SERVER] 🟦 통계:", statsData);
    console.log("[SERVER] 🟦 마이그레이션 결과:", migrationResult.success);

    return (
      <div
        style={{
          background: "var(--bg-secondary)",
          padding: "2rem",
          borderRadius: "8px",
          border: "1px solid var(--border-color)",
        }}
      >
        {/* 컴포넌트 식별 */}
        <div className="component-badge">
          <span className="badge badge-server">🟦 Server Component</span>
          <span className="component-info">
            ServerExample (Service Layer) - 시나리오별 비즈니스 로직 처리
          </span>
        </div>

        <h2 style={{ marginBottom: "1.5rem", color: "var(--text-color)" }}>
          서버 컴포넌트 + Service Layer
        </h2>

        {/* 📊 통계 정보 */}
        <div style={{ marginBottom: "2rem" }}>
          <h3 style={{ color: "var(--text-color)", marginBottom: "1rem" }}>
            📊 실시간 통계 (Service Layer 직접 접근)
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: "1rem",
            }}
          >
            <div
              style={{
                background: "var(--bg-color)",
                padding: "1rem",
                borderRadius: "6px",
                border: "1px solid var(--border-light)",
              }}
            >
              <div
                style={{
                  fontSize: "2rem",
                  fontWeight: "bold",
                  color: "var(--primary-color)",
                }}
              >
                {statsData.totalPosts}
              </div>
              <div
                style={{ fontSize: "0.875rem", color: "var(--text-secondary)" }}
              >
                총 게시물
              </div>
            </div>

            <div
              style={{
                background: "var(--bg-color)",
                padding: "1rem",
                borderRadius: "6px",
                border: "1px solid var(--border-light)",
              }}
            >
              <div
                style={{
                  fontSize: "2rem",
                  fontWeight: "bold",
                  color: "var(--success-color)",
                }}
              >
                {statsData.avgContentLength}
              </div>
              <div
                style={{ fontSize: "0.875rem", color: "var(--text-secondary)" }}
              >
                평균 글자 수
              </div>
            </div>

            <div
              style={{
                background: "var(--bg-color)",
                padding: "1rem",
                borderRadius: "6px",
                border: "1px solid var(--border-light)",
              }}
            >
              <div
                style={{
                  fontSize: "1rem",
                  fontWeight: "bold",
                  color: "var(--text-color)",
                }}
              >
                {statsData.latestPost?.title.slice(0, 10)}...
              </div>
              <div
                style={{ fontSize: "0.875rem", color: "var(--text-secondary)" }}
              >
                최신 게시물
              </div>
            </div>
          </div>
        </div>

        {/* 🎯 시나리오별 기능 설명 */}
        <div style={{ marginBottom: "2rem" }}>
          <h3 style={{ color: "var(--text-color)", marginBottom: "1rem" }}>
            🎯 지원하는 시나리오들
          </h3>
          <div style={{ display: "grid", gap: "1rem" }}>
            <div
              style={{
                background: "var(--bg-color)",
                padding: "1rem",
                borderRadius: "6px",
                border: "1px solid var(--border-light)",
              }}
            >
              <h4
                style={{ margin: "0 0 0.5rem", color: "var(--primary-color)" }}
              >
                📝 블로그 포스팅 시나리오
              </h4>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.875rem",
                  color: "var(--text-secondary)",
                }}
              >
                제목 자동 포맷팅 + 내용 전처리 + "Posted via Blog Scenario" 태그
                추가
              </p>
            </div>

            <div
              style={{
                background: "var(--bg-color)",
                padding: "1rem",
                borderRadius: "6px",
                border: "1px solid var(--border-light)",
              }}
            >
              <h4
                style={{ margin: "0 0 0.5rem", color: "var(--warning-color)" }}
              >
                📢 공지사항 시나리오
              </h4>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.875rem",
                  color: "var(--text-secondary)",
                }}
              >
                "[공지]" 접두사 + 공지사항 포맷 적용 + "관리자" 서명 추가
              </p>
            </div>

            <div
              style={{
                background: "var(--bg-color)",
                padding: "1rem",
                borderRadius: "6px",
                border: "1px solid var(--border-light)",
              }}
            >
              <h4
                style={{ margin: "0 0 0.5rem", color: "var(--success-color)" }}
              >
                🔄 데이터 마이그레이션 시나리오
              </h4>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.875rem",
                  color: "var(--text-secondary)",
                }}
              >
                기존 데이터 정리 + 타임스탬프 업데이트 + 데이터 무결성 검사
              </p>
            </div>
          </div>
        </div>

        {/* 📋 게시물 목록 */}
        <div style={{ marginBottom: "2rem" }}>
          <h3 style={{ color: "var(--text-color)", marginBottom: "1rem" }}>
            📋 게시물 목록 (Service Layer 직접 접근)
          </h3>
          <div style={{ display: "grid", gap: "1rem" }}>
            {postsResponse.data.slice(0, 5).map((post) => (
              <Link
                key={post.id}
                href={`/post/${post.id}`}
                className="post-link"
                style={{ textDecoration: "none" }}
              >
                <div
                  style={{
                    background: "var(--bg-color)",
                    padding: "1rem",
                    borderRadius: "6px",
                    border: "1px solid var(--border-light)",
                    transition: "var(--transition-theme)",
                  }}
                >
                  <h4
                    style={{
                      margin: "0 0 0.5rem",
                      color: "var(--text-color)",
                      fontSize: "1rem",
                    }}
                  >
                    {post.title}
                  </h4>
                  <p
                    style={{
                      margin: "0 0 0.5rem",
                      fontSize: "0.875rem",
                      color: "var(--text-secondary)",
                      lineHeight: "1.4",
                    }}
                  >
                    {post.content.length > 100
                      ? `${post.content.slice(0, 100)}...`
                      : post.content}
                  </p>
                  <div
                    style={{
                      fontSize: "0.75rem",
                      color: "var(--text-muted)",
                    }}
                  >
                    📅 {new Date(post.timestamp).toLocaleString("ko-KR")}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* 🔍 기술적 특징 */}
        <div style={{ marginBottom: "1rem" }}>
          <h3 style={{ color: "var(--text-color)", marginBottom: "1rem" }}>
            🔍 Service Layer의 장점
          </h3>
          <ul style={{ color: "var(--text-secondary)", paddingLeft: "1.5rem" }}>
            <li>
              <strong>서버 컴포넌트</strong>: Service Layer 직접 접근 → HTTP
              오버헤드 없음
            </li>
            <li>
              <strong>클라이언트 컴포넌트</strong>: HTTP API를 통한 Service
              Layer 접근
            </li>
            <li>
              <strong>시나리오 관리</strong>: 비즈니스 로직 중앙화로 유지보수성
              향상
            </li>
            <li>
              <strong>타입 안전성</strong>: TypeScript로 인터페이스 통일
            </li>
            <li>
              <strong>재사용성</strong>: 서버/클라이언트 환경에서 동일한 로직
              공유
            </li>
          </ul>
        </div>

        {/* 현재 테마 정보 */}
        <div
          style={{
            marginTop: "1.5rem",
            padding: "1rem",
            background: "var(--bg-tertiary)",
            borderRadius: "6px",
            fontSize: "0.875rem",
            color: "var(--text-secondary)",
          }}
        >
          🎨 현재 테마:{" "}
          <strong style={{ color: "var(--text-color)" }}>
            {themeData.theme}
          </strong>{" "}
          | 📊 총 {postsResponse.data.length}개 게시물 | 🕐{" "}
          {new Date(postsResponse.timestamp || "").toLocaleString("ko-KR")}
        </div>
      </div>
    );
  } catch (error) {
    console.error("[SERVER] ❌ ServerExample 에러:", error);

    return (
      <div
        style={{
          background: "var(--bg-secondary)",
          padding: "2rem",
          borderRadius: "8px",
          border: "1px solid var(--danger-color)",
        }}
      >
        <div className="component-badge">
          <span className="badge badge-server">🟦 Server Component</span>
          <span className="component-info">ServerExample - 에러 발생</span>
        </div>

        <h2 style={{ color: "var(--danger-color)", marginBottom: "1rem" }}>
          ❌ 서버 데이터 로드 실패
        </h2>

        <p style={{ color: "var(--text-secondary)" }}>
          Service Layer에서 데이터를 가져오는 중 오류가 발생했습니다.
        </p>

        <pre
          style={{
            background: "var(--bg-color)",
            padding: "1rem",
            borderRadius: "4px",
            fontSize: "0.875rem",
            color: "var(--text-muted)",
            overflow: "auto",
          }}
        >
          {error instanceof Error ? error.message : String(error)}
        </pre>
      </div>
    );
  }
}

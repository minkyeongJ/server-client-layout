"use client";
import { useState } from "react";
import { usePostsContext } from "./PostsProvider";

/**
 * 🟢 CLIENT EXAMPLE COMPONENT - Service Layer 시나리오 활용
 *
 * ✅ 클라이언트 컴포넌트에서 시나리오 관리
 * - Context를 통한 Service Layer 접근
 * - 시나리오별 게시물 생성 UI
 * - 실시간 상태 업데이트
 * - 사용자 인터랙션 처리
 */

export default function ClientExample() {
  console.log(
    "[CLIENT] 🟢 ClientExample (Service Layer 시나리오) - 브라우저에서 실행됨"
  );

  const {
    posts,
    loading,
    error,
    createPost,
    createBlogPost, // 🎯 시나리오별 함수
    createAnnouncement, // 🎯 시나리오별 함수
    getPostStats,
  } = usePostsContext();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedScenario, setSelectedScenario] = useState<
    "default" | "blog" | "announcement"
  >("default");

  // 📊 실시간 통계 계산
  const stats = getPostStats();

  // 🎯 시나리오별 게시물 생성
  const handleCreatePost = async () => {
    if (!title.trim() || !content.trim()) {
      alert("제목과 내용을 입력해주세요!");
      return;
    }

    try {
      console.log("[CLIENT] 🟢 시나리오별 게시물 생성:", selectedScenario);

      // 시나리오에 따라 다른 함수 호출
      switch (selectedScenario) {
        case "blog":
          await createBlogPost(title, content);
          break;
        case "announcement":
          await createAnnouncement(title, content);
          break;
        default:
          await createPost(title, content);
          break;
      }

      // 성공 시 폼 초기화
      setTitle("");
      setContent("");

      console.log("[CLIENT] 🟢 시나리오 실행 완료:", selectedScenario);
    } catch (err) {
      console.error("[CLIENT] ❌ 게시물 생성 실패:", err);
      // 에러는 Context에서 처리됨
    }
  };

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
        <span className="badge badge-client">🟢 Client Component</span>
        <span className="component-info">
          ClientExample (Service Layer) - 시나리오별 게시물 생성
        </span>
      </div>

      <h2 style={{ marginBottom: "1.5rem", color: "var(--text-color)" }}>
        클라이언트 컴포넌트 + Service Layer
      </h2>

      {/* 📊 실시간 통계 */}
      <div style={{ marginBottom: "2rem" }}>
        <h3 style={{ color: "var(--text-color)", marginBottom: "1rem" }}>
          📊 실시간 통계 (Context API)
        </h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
            gap: "1rem",
          }}
        >
          <div
            style={{
              background: "var(--bg-color)",
              padding: "1rem",
              borderRadius: "6px",
              border: "1px solid var(--border-light)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: "1.5rem",
                fontWeight: "bold",
                color: "var(--primary-color)",
              }}
            >
              {stats.totalPosts}
            </div>
            <div
              style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}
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
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: "1rem",
                fontWeight: "bold",
                color: "var(--success-color)",
              }}
            >
              {stats.latestPost
                ? stats.latestPost.title.slice(0, 8) + "..."
                : "없음"}
            </div>
            <div
              style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}
            >
              최신 게시물
            </div>
          </div>

          <div
            style={{
              background: "var(--bg-color)",
              padding: "1rem",
              borderRadius: "6px",
              border: "1px solid var(--border-light)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: "1rem",
                fontWeight: "bold",
                color: loading
                  ? "var(--warning-color)"
                  : "var(--success-color)",
              }}
            >
              {loading ? "🔄" : "✅"}
            </div>
            <div
              style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}
            >
              상태
            </div>
          </div>
        </div>
      </div>

      {/* 🎯 시나리오 선택 */}
      <div style={{ marginBottom: "1.5rem" }}>
        <h3 style={{ color: "var(--text-color)", marginBottom: "1rem" }}>
          🎯 게시물 생성 시나리오 선택
        </h3>

        <div style={{ display: "grid", gap: "0.5rem", marginBottom: "1rem" }}>
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.75rem",
              background:
                selectedScenario === "default"
                  ? "var(--bg-tertiary)"
                  : "var(--bg-color)",
              border: `1px solid ${
                selectedScenario === "default"
                  ? "var(--primary-color)"
                  : "var(--border-light)"
              }`,
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            <input
              type="radio"
              name="scenario"
              value="default"
              checked={selectedScenario === "default"}
              onChange={(e) => setSelectedScenario(e.target.value as any)}
              style={{ marginRight: "0.5rem" }}
            />
            <div>
              <div style={{ fontWeight: "bold", color: "var(--text-color)" }}>
                📝 기본 게시물
              </div>
              <div
                style={{ fontSize: "0.875rem", color: "var(--text-secondary)" }}
              >
                제목과 내용을 그대로 저장
              </div>
            </div>
          </label>

          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.75rem",
              background:
                selectedScenario === "blog"
                  ? "var(--bg-tertiary)"
                  : "var(--bg-color)",
              border: `1px solid ${
                selectedScenario === "blog"
                  ? "var(--primary-color)"
                  : "var(--border-light)"
              }`,
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            <input
              type="radio"
              name="scenario"
              value="blog"
              checked={selectedScenario === "blog"}
              onChange={(e) => setSelectedScenario(e.target.value as any)}
              style={{ marginRight: "0.5rem" }}
            />
            <div>
              <div style={{ fontWeight: "bold", color: "var(--text-color)" }}>
                📝 블로그 포스트 시나리오
              </div>
              <div
                style={{ fontSize: "0.875rem", color: "var(--text-secondary)" }}
              >
                제목 포맷팅 + "Posted via Blog Scenario" 태그 자동 추가
              </div>
            </div>
          </label>

          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.75rem",
              background:
                selectedScenario === "announcement"
                  ? "var(--bg-tertiary)"
                  : "var(--bg-color)",
              border: `1px solid ${
                selectedScenario === "announcement"
                  ? "var(--primary-color)"
                  : "var(--border-light)"
              }`,
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            <input
              type="radio"
              name="scenario"
              value="announcement"
              checked={selectedScenario === "announcement"}
              onChange={(e) => setSelectedScenario(e.target.value as any)}
              style={{ marginRight: "0.5rem" }}
            />
            <div>
              <div style={{ fontWeight: "bold", color: "var(--text-color)" }}>
                📢 공지사항 시나리오
              </div>
              <div
                style={{ fontSize: "0.875rem", color: "var(--text-secondary)" }}
              >
                "[공지]" 접두사 + 공지 포맷 + "관리자" 서명 자동 추가
              </div>
            </div>
          </label>
        </div>
      </div>

      {/* ✏️ 게시물 작성 폼 */}
      <div style={{ marginBottom: "2rem" }}>
        <h3 style={{ color: "var(--text-color)", marginBottom: "1rem" }}>
          ✏️ 새 게시물 작성
        </h3>

        <div style={{ display: "grid", gap: "1rem" }}>
          <div>
            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                fontWeight: "500",
                color: "var(--text-color)",
              }}
            >
              제목
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="게시물 제목을 입력하세요"
              disabled={loading}
              style={{
                width: "100%",
                padding: "0.75rem",
                borderRadius: "6px",
                border: "1px solid var(--border-color)",
                background: "var(--bg-color)",
                color: "var(--text-color)",
                fontSize: "1rem",
              }}
            />
          </div>

          <div>
            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                fontWeight: "500",
                color: "var(--text-color)",
              }}
            >
              내용
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="게시물 내용을 입력하세요"
              disabled={loading}
              rows={4}
              style={{
                width: "100%",
                padding: "0.75rem",
                borderRadius: "6px",
                border: "1px solid var(--border-color)",
                background: "var(--bg-color)",
                color: "var(--text-color)",
                fontSize: "1rem",
                resize: "vertical",
                minHeight: "100px",
              }}
            />
          </div>

          <button
            onClick={handleCreatePost}
            disabled={loading || !title.trim() || !content.trim()}
            style={{
              padding: "0.75rem 1.5rem",
              borderRadius: "6px",
              border: "none",
              background: loading
                ? "var(--text-muted)"
                : "var(--primary-color)",
              color: "white",
              fontSize: "1rem",
              fontWeight: "500",
              cursor: loading ? "not-allowed" : "pointer",
              transition: "var(--transition-theme)",
              opacity: loading || !title.trim() || !content.trim() ? 0.6 : 1,
            }}
          >
            {loading
              ? "🔄 생성 중..."
              : `📝 ${
                  selectedScenario === "default"
                    ? "게시물"
                    : selectedScenario === "blog"
                    ? "블로그 포스트"
                    : "공지사항"
                } 생성`}
          </button>
        </div>
      </div>

      {/* ⚠️ 에러 표시 */}
      {error && (
        <div
          style={{
            background: "var(--danger-color)",
            color: "white",
            padding: "1rem",
            borderRadius: "6px",
            marginBottom: "1rem",
            fontSize: "0.875rem",
          }}
        >
          ❌ 오류: {error}
        </div>
      )}

      {/* 📋 최근 게시물 미리보기 */}
      <div style={{ marginBottom: "1rem" }}>
        <h3 style={{ color: "var(--text-color)", marginBottom: "1rem" }}>
          📋 최근 게시물 (상위 3개)
        </h3>

        {posts.length === 0 ? (
          <div
            style={{
              background: "var(--bg-color)",
              padding: "2rem",
              borderRadius: "6px",
              border: "1px solid var(--border-light)",
              textAlign: "center",
              color: "var(--text-secondary)",
            }}
          >
            아직 게시물이 없습니다. 첫 번째 게시물을 작성해보세요!
          </div>
        ) : (
          <div style={{ display: "grid", gap: "0.75rem" }}>
            {posts.slice(0, 3).map((post) => (
              <div
                key={post.id}
                style={{
                  background: "var(--bg-color)",
                  padding: "1rem",
                  borderRadius: "6px",
                  border: "1px solid var(--border-light)",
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
                  {post.content.length > 80
                    ? `${post.content.slice(0, 80)}...`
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
            ))}
          </div>
        )}
      </div>

      {/* 🔍 Context API 특징 */}
      <div
        style={{
          background: "var(--bg-tertiary)",
          padding: "1rem",
          borderRadius: "6px",
          fontSize: "0.875rem",
          border: "1px solid var(--border-color)",
        }}
      >
        <strong style={{ color: "var(--text-color)" }}>
          🔍 Service Layer + Context API 특징:
        </strong>
        <ul
          style={{
            marginLeft: "1.5rem",
            marginTop: "0.5rem",
            color: "var(--text-secondary)",
          }}
        >
          <li>
            <strong>시나리오 관리</strong>: Context에서 비즈니스 로직별 함수
            제공
          </li>
          <li>
            <strong>실시간 상태</strong>: 게시물 생성 시 즉시 UI 업데이트
          </li>
          <li>
            <strong>타입 안전성</strong>: Service Layer와 동일한 타입 사용
          </li>
          <li>
            <strong>에러 처리</strong>: Context에서 중앙화된 에러 관리
          </li>
          <li>
            <strong>로딩 상태</strong>: 사용자 친화적 인터랙션
          </li>
        </ul>
      </div>
    </div>
  );
}

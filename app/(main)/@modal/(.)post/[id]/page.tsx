import Modal from "../../../_components/Modal";
import { getPostsData } from "../../../../api/posts/route";

/**
 * 🟦 INTERCEPTED POST DETAIL (서버 컴포넌트 + 클라이언트 모달)
 *
 * ✅ 인터셉터 라우트로 구현된 게시물 상세 모달
 * - 경로: @modal/(..)post/[id]/page.tsx
 * - 네비게이션: /post/[id] 경로를 가로채서 모달로 표시
 * - 직접 접근: /post/[id]는 여전히 전체 페이지로 표시
 * - 하이브리드: 서버 컴포넌트 데이터 + 클라이언트 모달 UI
 */

interface InterceptedPostDetailProps {
  params: {
    id: string;
  };
}

export default async function InterceptedPostDetail({
  params,
}: InterceptedPostDetailProps) {
  console.log(
    "[SERVER] 🟦 ⭐ InterceptedPostDetail 렌더링됨!!! - 인터셉터 모달",
    params.id
  );
  console.log("[SERVER] 🔍 인터셉터 라우트가 실행되고 있습니다!");

  // 서버에서 게시물 데이터 가져오기
  const postsResponse = await getPostsData();
  const post = postsResponse.data.find(
    (p: any) => p.id.toString() === params.id
  );

  if (!post) {
    console.log("[SERVER] ❌ 게시물을 찾을 수 없음:", params.id);
    return (
      <Modal>
        <div style={{ textAlign: "center", padding: "2rem" }}>
          <div
            className="component-badge"
            style={{ justifyContent: "center", marginBottom: "1rem" }}
          >
            <span className="badge badge-server">🟦 Server Component</span>
            <span className="component-info">인터셉터 라우트 - 404</span>
          </div>

          <h2 style={{ color: "var(--text-color)", marginBottom: "1rem" }}>
            게시물을 찾을 수 없습니다
          </h2>
          <p style={{ color: "var(--text-secondary)" }}>
            요청하신 게시물 (ID: {params.id})이 존재하지 않습니다.
          </p>
        </div>
      </Modal>
    );
  }

  console.log("[SERVER] ✅ 게시물 찾음:", post.title);

  return (
    <Modal title={post.title}>
      <div>
        {/* 디버깅 정보 */}
        <div
          style={{
            background: "yellow",
            color: "black",
            padding: "10px",
            marginBottom: "1rem",
            borderRadius: "4px",
            fontSize: "14px",
            fontWeight: "bold",
          }}
        >
          🎯 인터셉터 라우트 성공! 게시물 ID: {params.id}
        </div>

        <div className="component-badge" style={{ marginBottom: "1.5rem" }}>
          <span className="badge badge-server">🟦 Server Component</span>
          <span className="component-info">인터셉터 라우트 콘텐츠</span>
        </div>

        {/* 게시물 메타 정보 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "1.5rem",
            padding: "1rem",
            backgroundColor: "var(--bg-secondary)",
            borderRadius: "6px",
          }}
        >
          <span
            style={{
              backgroundColor: "var(--primary-color)",
              color: "white",
              padding: "0.25rem 0.75rem",
              borderRadius: "12px",
              fontSize: "0.75rem",
              fontWeight: "600",
            }}
          >
            #{post.id}
          </span>
          <time
            style={{
              color: "var(--text-muted)",
              fontSize: "0.875rem",
            }}
          >
            {new Date(post.createdAt).toLocaleString("ko-KR")}
          </time>
        </div>

        {/* 게시물 제목 */}
        <h2
          style={{
            color: "var(--text-color)",
            margin: "0 0 1.5rem 0",
            fontSize: "1.5rem",
            fontWeight: "bold",
            lineHeight: "1.3",
          }}
        >
          {post.title}
        </h2>

        {/* 게시물 내용 */}
        <div
          style={{
            color: "var(--text-secondary)",
            fontSize: "1rem",
            lineHeight: "1.6",
            whiteSpace: "pre-wrap",
            marginBottom: "2rem",
          }}
        >
          {post.content}
        </div>

        {/* 라우팅 정보 */}
        <div
          style={{
            padding: "1rem",
            backgroundColor: "var(--bg-tertiary)",
            border: "1px solid var(--border-color)",
            borderRadius: "6px",
            fontSize: "0.875rem",
          }}
        >
          <strong style={{ color: "var(--text-color)" }}>
            🔄 인터셉터 라우트 동작:
          </strong>
          <ul
            style={{
              marginLeft: "1.5rem",
              marginTop: "0.5rem",
              color: "var(--text-secondary)",
            }}
          >
            <li>
              <strong>현재 상태:</strong> 모달로 표시 (패러럴 + 인터셉터 라우트)
            </li>
            <li>
              <strong>새로고침:</strong> 전체 페이지로 표시 (/post/{params.id})
            </li>
            <li>
              <strong>직접 접근:</strong> 전체 페이지로 표시
            </li>
            <li>
              <strong>네비게이션:</strong> Link 클릭 시 모달로 가로채기
            </li>
          </ul>
        </div>
      </div>
    </Modal>
  );
}

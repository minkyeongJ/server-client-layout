import Link from "next/link";
import { getPostsData } from "../../../api/posts/route";

/**
 * 🟦 POST DETAIL PAGE (서버 컴포넌트)
 *
 * ✅ 게시물 상세 페이지
 * - 서버에서 게시물 데이터 페칭
 * - URL: /post/[id]
 * - 직접 접근 시 전체 페이지로 표시
 */

interface PostDetailPageProps {
  params: {
    id: string;
  };
}

export default async function PostDetailPage({ params }: PostDetailPageProps) {
  console.log("[SERVER] 🟦 PostDetailPage 렌더링 - 서버에서 실행됨", params.id);

  // 서버에서 게시물 데이터 가져오기
  const postsResponse = await getPostsData();
  const post = postsResponse.data.find(
    (p: any) => p.id.toString() === params.id
  );

  if (!post) {
    return (
      <div
        className="container"
        style={{ padding: "2rem", textAlign: "center" }}
      >
        <div className="component-badge" style={{ justifyContent: "center" }}>
          <span className="badge badge-server">🟦 Server Component</span>
          <span className="component-info">게시물 상세 페이지 - 404</span>
        </div>

        <h1 style={{ color: "var(--text-color)", marginBottom: "1rem" }}>
          게시물을 찾을 수 없습니다
        </h1>
        <p style={{ color: "var(--text-secondary)", marginBottom: "2rem" }}>
          요청하신 게시물 (ID: {params.id})이 존재하지 않습니다.
        </p>

        <Link
          href="/"
          className="btn"
          style={{
            background: "var(--primary-color)",
            color: "white",
            textDecoration: "none",
            padding: "0.75rem 1.5rem",
            borderRadius: "6px",
            display: "inline-block",
          }}
        >
          ← 홈으로 돌아가기
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: "2rem", maxWidth: "800px" }}>
      <div className="component-badge" style={{ marginBottom: "2rem" }}>
        <span className="badge badge-server">🟦 Server Component</span>
        <span className="component-info">게시물 상세 페이지</span>
      </div>

      {/* 네비게이션 */}
      <div style={{ marginBottom: "2rem" }}>
        <Link
          href="/"
          style={{
            color: "var(--primary-color)",
            textDecoration: "none",
            fontSize: "0.875rem",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          ← 목록으로 돌아가기
        </Link>
      </div>

      {/* 게시물 내용 */}
      <article
        style={{
          backgroundColor: "var(--bg-color)",
          border: "1px solid var(--border-color)",
          borderRadius: "8px",
          padding: "2rem",
          boxShadow: "var(--shadow-lg)",
        }}
      >
        <header
          style={{
            marginBottom: "2rem",
            borderBottom: "1px solid var(--border-light)",
            paddingBottom: "1rem",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              marginBottom: "0.5rem",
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

          <h1
            style={{
              color: "var(--text-color)",
              margin: 0,
              fontSize: "2rem",
              fontWeight: "bold",
              lineHeight: "1.2",
            }}
          >
            {post.title}
          </h1>
        </header>

        <div
          style={{
            color: "var(--text-secondary)",
            fontSize: "1.125rem",
            lineHeight: "1.6",
            whiteSpace: "pre-wrap",
          }}
        >
          {post.content}
        </div>
      </article>

      {/* 서버 컴포넌트 정보 */}
      <div
        style={{
          marginTop: "2rem",
          padding: "1rem",
          backgroundColor: "var(--bg-secondary)",
          border: "1px solid var(--primary-color)",
          borderRadius: "6px",
          fontSize: "0.875rem",
        }}
      >
        <strong style={{ color: "var(--text-color)" }}>
          🟦 서버 컴포넌트 특징:
        </strong>
        <ul
          style={{
            marginLeft: "1.5rem",
            marginTop: "0.5rem",
            color: "var(--text-secondary)",
          }}
        >
          <li>
            <strong>직접 접근:</strong> /post/{params.id} URL로 전체 페이지
            렌더링
          </li>
          <li>
            <strong>SEO 최적화:</strong> 서버에서 완전한 HTML 생성
          </li>
          <li>
            <strong>데이터 페칭:</strong> 서버에서 게시물 데이터 미리 로드
          </li>
          <li>
            <strong>정적 렌더링:</strong> 빌드 시 또는 요청 시 서버에서 생성
          </li>
        </ul>
      </div>
    </div>
  );
}

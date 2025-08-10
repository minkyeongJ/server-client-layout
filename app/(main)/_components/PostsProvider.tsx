"use client";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
} from "react";
import {
  PostsService,
  type Post,
  type PostsResponse,
} from "@/app/services/postsService";

/**
 * 🟢 POSTS PROVIDER - Service Layer 통합
 *
 * ✅ Service Layer 기반 클라이언트 상태 관리
 * - HTTP API를 통한 Service Layer 접근
 * - 시나리오별 게시물 생성 지원
 * - 타입 안전성 보장
 * - 에러 처리 및 로딩 상태 관리
 */

interface PostsContextType {
  posts: Post[];
  loading: boolean;
  error: string | null;

  // 기본 CRUD 함수들
  fetchPosts: () => Promise<void>;
  createPost: (title: string, content: string) => Promise<void>;

  // 🎯 시나리오별 함수들 (Context에서 시나리오 관리!)
  createBlogPost: (title: string, content: string) => Promise<void>;
  createAnnouncement: (title: string, content: string) => Promise<void>;

  // 통계 및 기타
  getPostStats: () => { totalPosts: number; latestPost: Post | null };
}

const PostsContext = createContext<PostsContextType | undefined>(undefined);

export function usePostsContext() {
  const context = useContext(PostsContext);
  if (!context) {
    throw new Error("usePostsContext must be used within PostsProvider");
  }
  return context;
}

interface PostsProviderProps {
  children: ReactNode;
}

export default function PostsProvider({ children }: PostsProviderProps) {
  console.log("[CLIENT] 🟢 PostsProvider (Service Layer 통합) - 시나리오 관리");

  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 📖 게시물 목록 조회
  const fetchPosts = useCallback(async () => {
    try {
      console.log("[CLIENT] 🟢 fetchPosts - Service Layer API 호출");
      setLoading(true);
      setError(null);

      const response = await fetch("/api/posts");
      const result: PostsResponse = await response.json();

      if (result.success) {
        setPosts(result.data);
        console.log(
          "[CLIENT] 🟢 게시물 목록 업데이트:",
          result.data.length,
          "개"
        );
      } else {
        throw new Error("게시물 조회 실패");
      }
    } catch (err) {
      console.error("[CLIENT] ❌ fetchPosts 에러:", err);
      setError(err instanceof Error ? err.message : "게시물 조회 실패");
    } finally {
      setLoading(false);
    }
  }, []);

  // ✏️ 기본 게시물 생성
  const createPost = useCallback(async (title: string, content: string) => {
    return await createPostWithScenario(title, content, "default");
  }, []);

  // 🎯 시나리오별 게시물 생성 (내부 함수)
  const createPostWithScenario = useCallback(
    async (title: string, content: string, scenario: string) => {
      try {
        console.log("[CLIENT] 🟢 createPost - 시나리오:", scenario);
        setLoading(true);
        setError(null);

        const response = await fetch("/api/posts", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ title, content, scenario }),
        });

        const result: PostsResponse = await response.json();

        if (result.success) {
          setPosts(result.data);
          console.log("[CLIENT] 🟢 게시물 생성 완료:", title);
        } else {
          throw new Error(result.error || "게시물 생성 실패");
        }
      } catch (err) {
        console.error("[CLIENT] ❌ createPost 에러:", err);
        setError(err instanceof Error ? err.message : "게시물 생성 실패");
        throw err; // 상위에서 처리할 수 있도록
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // 📝 블로그 포스트 시나리오
  const createBlogPost = useCallback(
    async (title: string, content: string) => {
      console.log("[CLIENT] 🟢 블로그 포스트 시나리오 실행:", title);
      return await createPostWithScenario(title, content, "blog");
    },
    [createPostWithScenario]
  );

  // 📢 공지사항 시나리오
  const createAnnouncement = useCallback(
    async (title: string, content: string) => {
      console.log("[CLIENT] 🟢 공지사항 시나리오 실행:", title);
      return await createPostWithScenario(title, content, "announcement");
    },
    [createPostWithScenario]
  );

  // 📊 클라이언트 사이드 통계 계산
  const getPostStats = useCallback(() => {
    const totalPosts = posts.length;
    const latestPost = posts.length > 0 ? posts[0] : null;

    console.log("[CLIENT] 🟢 클라이언트 통계 계산:", {
      totalPosts,
      latestPost: latestPost?.title,
    });

    return { totalPosts, latestPost };
  }, [posts]);

  // 초기 데이터 로드
  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const value: PostsContextType = {
    posts,
    loading,
    error,
    fetchPosts,
    createPost,
    createBlogPost, // 🎯 시나리오별 함수
    createAnnouncement, // 🎯 시나리오별 함수
    getPostStats,
  };

  return (
    <PostsContext.Provider value={value}>
      <div className="component-badge">
        <span className="badge badge-context">🟢 Context Provider</span>
        <span className="component-info">
          PostsProvider (Service Layer) - 게시물: {posts.length}개
          {loading && " (로딩 중...)"}
          {error && ` (오류: ${error})`}
        </span>
      </div>
      {children}
    </PostsContext.Provider>
  );
}

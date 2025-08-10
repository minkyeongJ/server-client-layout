/**
 * 📦 POSTS SERVICE LAYER
 *
 * ✅ 서버와 클라이언트가 공유하는 비즈니스 로직
 * - 데이터 접근 로직 통합
 * - 비즈니스 규칙 중앙화
 * - 타입 안전성 보장
 */

export interface Post {
  id: string;
  title: string;
  content: string;
  timestamp: string;
}

export interface PostsResponse {
  success: boolean;
  data: Post[];
  timestamp?: string;
  error?: string; // 에러 메시지 (선택적)
}

// 📊 인메모리 데이터 저장소
let posts: Post[] = [
  {
    id: "1",
    title: "첫 번째 게시물",
    content: "서버 컴포넌트에서 렌더링된 내용입니다.",
    timestamp: new Date().toISOString(),
  },
  {
    id: "2",
    title: "두 번째 게시물",
    content: "클라이언트 컴포넌트에서도 접근 가능합니다.",
    timestamp: new Date().toISOString(),
  },
  {
    id: "3",
    title: "세 번째 게시물",
    content: "Context API와 Route Handler 모두 지원합니다.",
    timestamp: new Date().toISOString(),
  },
];

/**
 * 🔧 CORE BUSINESS LOGIC (서버/클라이언트 공용)
 */
export class PostsService {
  // 📖 게시물 목록 조회
  static async getPosts(): Promise<PostsResponse> {
    console.log("[SERVICE] 🔧 getPosts - 비즈니스 로직 실행");

    // 비즈니스 규칙: 최신순 정렬
    const sortedPosts = [...posts].sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

    return {
      success: true,
      data: sortedPosts,
      timestamp: new Date().toISOString(),
    };
  }

  // ✏️ 게시물 생성
  static async createPost(
    title: string,
    content: string
  ): Promise<PostsResponse> {
    console.log("[SERVICE] 🔧 createPost - 새 게시물 생성:", title);

    // 비즈니스 규칙: 유효성 검사
    if (!title?.trim() || !content?.trim()) {
      throw new Error("제목과 내용은 필수입니다");
    }

    if (title.length > 100) {
      throw new Error("제목은 100자를 초과할 수 없습니다");
    }

    // 새 게시물 생성
    const newPost: Post = {
      id: Date.now().toString(),
      title: title.trim(),
      content: content.trim(),
      timestamp: new Date().toISOString(),
    };

    // 맨 앞에 추가 (최신순)
    posts.unshift(newPost);

    return {
      success: true,
      data: posts,
      timestamp: new Date().toISOString(),
    };
  }

  // 🔍 게시물 상세 조회
  static async getPostById(id: string): Promise<Post | null> {
    console.log("[SERVICE] 🔧 getPostById - ID로 게시물 조회:", id);

    const post = posts.find((p) => p.id === id);
    return post || null;
  }

  // 🗑️ 게시물 삭제
  static async deletePost(id: string): Promise<PostsResponse> {
    console.log("[SERVICE] 🔧 deletePost - 게시물 삭제:", id);

    const index = posts.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new Error("게시물을 찾을 수 없습니다");
    }

    posts.splice(index, 1);

    return {
      success: true,
      data: posts,
      timestamp: new Date().toISOString(),
    };
  }

  // 📊 통계 정보
  static async getStats() {
    console.log("[SERVICE] 🔧 getStats - 통계 정보 계산");

    const totalPosts = posts.length;
    const avgContentLength =
      posts.reduce((sum, post) => sum + post.content.length, 0) / totalPosts;
    const latestPost = posts[0]; // 이미 최신순 정렬됨

    return {
      totalPosts,
      avgContentLength: Math.round(avgContentLength),
      latestPost,
      lastUpdated: new Date().toISOString(),
    };
  }
}

/**
 * 🎯 SCENARIO MANAGEMENT (시나리오별 로직)
 */
export class PostsScenarios {
  // 📝 블로그 포스팅 시나리오
  static async blogPostScenario(title: string, content: string) {
    console.log("[SCENARIO] 📝 블로그 포스팅 시나리오 실행");

    // 1. 제목 자동 포맷팅
    const formattedTitle = title.trim().replace(/\s+/g, " ");

    // 2. 내용 전처리
    const processedContent =
      content.trim() + "\n\n--- Posted via Blog Scenario ---";

    // 3. 게시물 생성
    return await PostsService.createPost(formattedTitle, processedContent);
  }

  // 📢 공지사항 시나리오
  static async announcementScenario(title: string, content: string) {
    console.log("[SCENARIO] 📢 공지사항 시나리오 실행");

    // 1. 공지사항 접두사 추가
    const announcementTitle = `[공지] ${title}`;

    // 2. 공지 포맷 적용
    const announcementContent = `🔔 공지사항\n\n${content}\n\n--- 관리자 ---`;

    // 3. 게시물 생성
    return await PostsService.createPost(
      announcementTitle,
      announcementContent
    );
  }

  // 🔄 데이터 마이그레이션 시나리오
  static async migrationScenario() {
    console.log("[SCENARIO] 🔄 데이터 마이그레이션 시나리오 실행");

    // 예시: 기존 게시물들의 타임스탬프 업데이트
    posts.forEach((post) => {
      if (!post.timestamp) {
        post.timestamp = new Date().toISOString();
      }
    });

    return await PostsService.getPosts();
  }
}

/**
 * 🏭 FACTORY PATTERNS (환경별 인스턴스)
 */
export class PostsServiceFactory {
  // 🟦 서버 환경용 인스턴스
  static forServer() {
    console.log("[FACTORY] 🟦 서버 환경용 PostsService 생성");
    return PostsService;
  }

  // 🟢 클라이언트 환경용 인스턴스
  static forClient() {
    console.log("[FACTORY] 🟢 클라이언트 환경용 PostsService 생성");
    return PostsService;
  }
}

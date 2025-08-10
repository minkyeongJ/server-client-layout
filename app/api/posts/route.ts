import { NextResponse } from "next/server";
import {
  PostsService,
  PostsScenarios,
  type PostsResponse,
} from "@/app/services/postsService";

/**
 * 🌐 POSTS ROUTE HANDLER - Service Layer 기반
 *
 * ✅ HTTP API (클라이언트 컴포넌트용)
 * ✅ 내부 함수 (서버 컴포넌트용)
 * ✅ 공통 비즈니스 로직 사용
 */

// 📖 게시물 목록 조회 (HTTP API)
export async function GET(): Promise<NextResponse> {
  try {
    console.log("[SERVER] 🌐 GET /api/posts - Service Layer 사용");

    const result = await PostsService.getPosts();

    console.log("[SERVER] 🌐 게시물 목록 반환:", result.data.length, "개");
    return NextResponse.json(result);
  } catch (error) {
    console.error("[SERVER] ❌ GET /api/posts 에러:", error);
    return NextResponse.json(
      { success: false, error: "게시물 조회 실패" },
      { status: 500 }
    );
  }
}

// ✏️ 게시물 생성 (HTTP API)
export async function POST(request: Request): Promise<NextResponse> {
  try {
    console.log("[SERVER] 🌐 POST /api/posts - Service Layer 사용");

    const body = await request.json();
    const { title, content, scenario = "default" } = body;

    let result: PostsResponse;

    // 🎯 시나리오별 처리
    switch (scenario) {
      case "blog":
        result = await PostsScenarios.blogPostScenario(title, content);
        break;
      case "announcement":
        result = await PostsScenarios.announcementScenario(title, content);
        break;
      default:
        result = await PostsService.createPost(title, content);
        break;
    }

    console.log("[SERVER] 🌐 게시물 생성 완료:", title);
    return NextResponse.json(result);
  } catch (error) {
    console.error("[SERVER] ❌ POST /api/posts 에러:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "게시물 생성 실패",
      },
      { status: 400 }
    );
  }
}

/**
 * 🔧 내부 함수들 (서버 컴포넌트용)
 */

// 📖 게시물 데이터 조회 (서버 컴포넌트용)
export async function getPostsData() {
  console.log("[SERVER] 🔄 getPostsData - Service Layer 내부 함수 호출");
  return await PostsService.getPosts();
}

// 🔍 게시물 상세 조회 (서버 컴포넌트용)
export async function getPostByIdData(id: string) {
  console.log("[SERVER] 🔄 getPostByIdData - ID:", id);
  return await PostsService.getPostById(id);
}

// 📊 통계 조회 (서버 컴포넌트용)
export async function getPostsStatsData() {
  console.log("[SERVER] 🔄 getPostsStatsData - Service Layer 통계");
  return await PostsService.getStats();
}

// 🎯 시나리오 실행 (서버 컴포넌트용)
export async function executeScenario(scenario: string, ...args: any[]) {
  console.log("[SERVER] 🔄 executeScenario:", scenario);

  switch (scenario) {
    case "migration":
      return await PostsScenarios.migrationScenario();
    case "blog":
      return await PostsScenarios.blogPostScenario(args[0], args[1]);
    case "announcement":
      return await PostsScenarios.announcementScenario(args[0], args[1]);
    default:
      throw new Error(`알 수 없는 시나리오: ${scenario}`);
  }
}

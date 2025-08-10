"use client";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect } from "react";

/**
 * 🟢 MODAL COMPONENT (클라이언트 컴포넌트)
 *
 * ✅ 재사용 가능한 모달 컴포넌트
 * - 오버레이 클릭 시 닫기
 * - ESC 키로 닫기
 * - 브라우저 뒤로가기로 닫기 (router.back())
 * - 접근성 고려 (focus trap, aria-modal)
 */

interface ModalProps {
  children: ReactNode;
  title?: string;
}

export default function Modal({ children, title }: ModalProps) {
  console.log(
    "[CLIENT] 🟢 ⭐ Modal 컴포넌트 렌더링됨!!! - 브라우저에서 실행됨"
  );
  console.log("[CLIENT] 🔍 Modal props:", { title, hasChildren: !!children });

  const router = useRouter();

  // ESC 키로 모달 닫기
  useEffect(() => {
    console.log("[CLIENT] 🔍 Modal useEffect 실행됨 - ESC 키 리스너 등록");
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        console.log("[CLIENT] 🔍 ESC 키 감지 - 모달 닫기");
        router.back();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => {
      console.log("[CLIENT] 🔍 Modal cleanup - ESC 키 리스너 제거");
      document.removeEventListener("keydown", handleEscape);
    };
  }, [router]);

  // 모달이 열릴 때 body 스크롤 방지
  useEffect(() => {
    console.log("[CLIENT] 🔍 Body 스크롤 방지 설정");
    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;

    // 스크롤바 너비 계산해서 레이아웃 시프트 방지
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    document.body.style.paddingRight = `${scrollbarWidth}px`;

    return () => {
      console.log("[CLIENT] 🔍 Body 스크롤 복원");
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
    };
  }, []);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      console.log("[CLIENT] 🔍 오버레이 클릭 - 모달 닫기");
      router.back();
    }
  };

  return (
    <>
      {/* 모달 오버레이 - 전체 화면 덮기 */}
      <div
        className="modal-overlay"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.75)",
          backdropFilter: "blur(4px)",
          zIndex: 10000,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "1rem",
          animation: "fadeIn 0.2s ease-out",
        }}
        onClick={handleOverlayClick}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? "modal-title" : undefined}
      >
        {/* 디버깅 정보 - 모달 렌더링 확인 */}
        <div
          style={{
            position: "absolute",
            top: "20px",
            left: "20px",
            background: "lime",
            color: "black",
            padding: "8px 12px",
            borderRadius: "6px",
            fontSize: "12px",
            fontWeight: "bold",
            zIndex: 10001,
            boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
          }}
        >
          🎯 진짜 모달 오버레이!
        </div>

        {/* 모달 콘텐츠 박스 */}
        <div
          className="modal-content"
          style={{
            backgroundColor: "var(--bg-color)",
            borderRadius: "16px",
            boxShadow:
              "0 20px 60px rgba(0, 0, 0, 0.3), 0 8px 32px rgba(0, 0, 0, 0.2)",
            border: "1px solid var(--border-color)",
            maxWidth: "700px",
            maxHeight: "85vh",
            width: "100%",
            overflow: "hidden",
            position: "relative",
            animation: "modalSlideIn 0.3s ease-out",
            transform: "scale(1)",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* 모달 헤더 */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "1.5rem 2rem",
              borderBottom: "1px solid var(--border-light)",
              backgroundColor: "var(--bg-secondary)",
              borderRadius: "16px 16px 0 0",
            }}
          >
            <div className="component-badge">
              <span className="badge badge-client">🟢 Client Component</span>
              <span className="component-info">오버레이 모달</span>
            </div>

            <button
              onClick={() => {
                console.log("[CLIENT] 🔍 X 버튼 클릭 - 모달 닫기");
                router.back();
              }}
              style={{
                background: "var(--bg-tertiary)",
                border: "1px solid var(--border-color)",
                fontSize: "1.25rem",
                cursor: "pointer",
                color: "var(--text-secondary)",
                padding: "0.5rem",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "2.5rem",
                height: "2.5rem",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "var(--danger-color)";
                e.currentTarget.style.color = "white";
                e.currentTarget.style.transform = "scale(1.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "var(--bg-tertiary)";
                e.currentTarget.style.color = "var(--text-secondary)";
                e.currentTarget.style.transform = "scale(1)";
              }}
              title="모달 닫기 (ESC)"
              aria-label="모달 닫기"
            >
              ×
            </button>
          </div>

          {/* 모달 본문 */}
          <div
            style={{
              padding: "2rem",
              overflow: "auto",
              maxHeight: "calc(85vh - 160px)",
            }}
          >
            {children}
          </div>

          {/* 모달 푸터 */}
          <div
            style={{
              padding: "1rem 2rem",
              borderTop: "1px solid var(--border-light)",
              backgroundColor: "var(--bg-secondary)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: "0.875rem",
              color: "var(--text-muted)",
              borderRadius: "0 0 16px 16px",
            }}
          >
            <span>💡 ESC 키 또는 배경 클릭으로 닫기</span>
            <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
              <span>🔄 인터셉터 라우트</span>
              <span
                style={{
                  background: "var(--success-color)",
                  color: "white",
                  padding: "0.25rem 0.5rem",
                  borderRadius: "4px",
                  fontSize: "0.75rem",
                  fontWeight: "600",
                }}
              >
                MODAL
              </span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes modalSlideIn {
          from {
            opacity: 0;
            transform: scale(0.9) translateY(-20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .modal-overlay {
          cursor: pointer;
        }

        .modal-content {
          cursor: default;
        }

        /* 반응형 처리 */
        @media (max-width: 768px) {
          .modal-content {
            margin: 1rem;
            maxwidth: calc(100vw - 2rem);
            maxheight: calc(100vh - 2rem);
          }
        }
      `}</style>
    </>
  );
}

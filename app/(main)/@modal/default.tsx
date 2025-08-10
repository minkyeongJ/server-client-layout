/**
 * 🟦 MODAL DEFAULT SLOT (서버 컴포넌트)
 *
 * ✅ 패러럴 라우트 @modal 슬롯의 기본 상태
 * - 모달이 없을 때 아무것도 렌더링하지 않음
 * - 서버 컴포넌트로 구성
 */

export default function Default() {
  console.log("[SERVER] 🟦 Modal Default 렌더링 - 모달 없음 (기본 상태)");

  // 모달이 없을 때는 아무것도 렌더링하지 않음
  return null;
}

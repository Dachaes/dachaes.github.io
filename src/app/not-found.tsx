import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="page empty-state">
      <p className="type-label-wide accent">404</p>
      <h1 className="type-section-title">페이지를 찾을 수 없습니다.</h1>
      <p className="type-body muted">주소를 확인하시거나 홈에서 다시 시작해 주세요.</p>
      <Link className="button primary" href="/">홈으로 가기</Link>
    </div>
  );
}

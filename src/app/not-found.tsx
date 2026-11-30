import Link from 'next/link';
export default function NotFound() { return <div className="container inner-page search-empty"><p className="eyebrow">404</p><h1>페이지를 찾을 수 없습니다.</h1><p>주소를 확인하시거나 홈에서 다시 시작해 주세요.</p><Link className="button primary" href="/">홈으로 가기</Link></div>; }

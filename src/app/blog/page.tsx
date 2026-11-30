import type { Metadata } from 'next';
import { BlogList } from '@/components/blog-list';
export const metadata: Metadata = { title: '블로그' };
export default function Blog() {
  return <div className="container inner-page"><div className="page-heading"><p className="eyebrow">THOUGHTS & NOTES</p><h1>개발의 기록<span className="purple">.</span></h1><p>배운 것, 고민한 것, 그리고 다음에 더 잘하고 싶은 것.</p></div><BlogList /></div>;
}

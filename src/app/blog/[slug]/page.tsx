import Link from 'next/link';
import { notFound } from 'next/navigation';
import { posts } from '@/data/content';
export const dynamicParams = false;
export function generateStaticParams() { return posts.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find(p => p.slug === slug);
  return { title: post?.title || '글을 찾을 수 없습니다', description: post?.description };
}
export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find(p => p.slug === slug);
  if (!post) notFound();
  return <article className="article container"><Link className="text-link" href="/blog/">블로그 목록</Link><header className="article-heading"><p className="eyebrow">{post.category} · 예시 글</p><h1>{post.title}</h1><p>{post.description}</p><div className="article-meta">전소현 <span>·</span> {post.date} <span>·</span> {post.readTime} 읽기</div></header><aside className="sample-notice">사이트 구성을 보여 주기 위한 예시 글입니다.</aside><div className="article-body">{post.sections.map(s => <section key={s.heading}><h2>{s.heading}</h2><p>{s.body}</p></section>)}</div><div className="article-end"><span>읽어 주셔서 감사합니다.</span><Link className="button secondary" href="/blog/">다른 기록 읽기</Link></div></article>;
}

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatDate, sortedPosts } from '@/data/content';

export const dynamicParams = false;
export function generateStaticParams() { return sortedPosts.map(p => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = sortedPosts.find(p => p.slug === slug);
  return { title: post?.title || '글을 찾을 수 없습니다', description: post?.description };
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = sortedPosts.findIndex(p => p.slug === slug);
  if (index < 0) notFound();
  const post = sortedPosts[index];
  const newer = sortedPosts[index - 1];
  const older = sortedPosts[index + 1];

  return (
    <article className="page article">
      <Link className="type-small back-link" href="/blog/">← 목록으로 돌아가기</Link>
      {post.cover && <img className="article-cover" src={post.cover} alt="" />}
      <header className="article-heading">
        <p className="type-small muted">{post.category} · <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readTime} 읽기</p>
        <h1 className="type-section-title">{post.title}</h1>
        <p className="type-body muted">{post.description}</p>
        {post.tags.length > 0 && <p className="article-tags">{post.tags.map(t => <span className="content-card-tag type-small" key={t}>#{t}</span>)}</p>}
      </header>
      {post.sample && <aside className="notice type-small">사이트 구성을 보여 주기 위한 예시 글입니다.</aside>}
      <nav className="toc" aria-label="목차">
        <p className="type-caption channels-label">CONTENTS</p>
        <ol>{post.sections.map((s, i) => <li key={s.heading}><a href={`#section-${i + 1}`}>{s.heading}</a></li>)}</ol>
      </nav>
      <div className="article-body">
        {post.sections.map((s, i) => <section key={s.heading} id={`section-${i + 1}`}><h2>{s.heading}</h2><p>{s.body}</p></section>)}
      </div>
      <nav className="post-nav" aria-label="이전 글과 다음 글">
        <p className="type-caption channels-label">전체 글</p>
        <div className="post-nav-grid">
          {older ? <Link href={`/blog/${older.slug}/`} className="post-nav-item"><span className="type-caption muted">이전 글</span><span className="type-small">{older.title}</span></Link> : <div className="post-nav-item empty"><span className="type-caption muted">이전 글</span><span className="type-small muted">이전 글 없음</span></div>}
          {newer ? <Link href={`/blog/${newer.slug}/`} className="post-nav-item next"><span className="type-caption muted">다음 글</span><span className="type-small">{newer.title}</span></Link> : <div className="post-nav-item next empty"><span className="type-caption muted">다음 글</span><span className="type-small muted">다음 글 없음</span></div>}
        </div>
      </nav>
    </article>
  );
}

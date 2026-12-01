import Link from 'next/link';
import { formatDate, type Post } from '@/data/content';

export function PostCard({ post, headingLevel = 'h2' }: { post: Post; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel;
  return (
    <Link href={`/blog/${post.slug}/`} className="content-card">
      {post.cover && <div className="content-card-cover"><img src={post.cover} alt="" loading="lazy" /></div>}
      <div className="content-card-copy">
        <div className="content-card-head">
          <Heading className="content-card-title type-subsection-title">{post.title}</Heading>
          <time className="content-card-date type-small" dateTime={post.date}>{formatDate(post.date)}</time>
        </div>
        <p className="content-card-description type-small">{post.description}</p>
        <div className="content-card-meta type-small">
          <span>{post.category}{post.sample && ' · 예시 글'}</span>
          {post.tags.length > 0 && <span className="content-card-tags">{post.tags.map(t => <span className="content-card-tag" key={t}>#{t}</span>)}</span>}
        </div>
      </div>
      <span className="content-card-arrow" aria-hidden="true">↗</span>
    </Link>
  );
}

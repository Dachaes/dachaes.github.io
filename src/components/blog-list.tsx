'use client';
import { useState } from 'react';
import { posts, sortedPosts } from '@/data/content';
import { Icon } from './icon';
import { PostCard } from './post-card';

export function BlogList() {
  const [query, setQuery] = useState('');
  const [order, setOrder] = useState<'new' | 'old'>('new');
  const q = query.toLowerCase().trim();
  const list = (order === 'new' ? sortedPosts : [...sortedPosts].reverse())
    .filter(p => `${p.title} ${p.description} ${p.category} ${p.tags.join(' ')}`.toLowerCase().includes(q));
  return <>
    <label className="blog-search">
      <Icon name="search" size={18} />
      <span className="sr-only">블로그 검색</span>
      <input type="search" placeholder="블로그 검색" value={query} onChange={e => setQuery(e.target.value)} />
    </label>
    <div className="blog-tools">
      <p className="type-small muted" aria-live="polite">{list.length} / {posts.length}</p>
      <div className="sort-toggle" role="group" aria-label="정렬">
        <button type="button" className={order === 'new' ? 'sort-button active' : 'sort-button'} aria-pressed={order === 'new'} onClick={() => setOrder('new')}>최신순</button>
        <span className="sort-separator">|</span>
        <button type="button" className={order === 'old' ? 'sort-button active' : 'sort-button'} aria-pressed={order === 'old'} onClick={() => setOrder('old')}>오래된순</button>
      </div>
    </div>
    <div className="post-list">{list.map(post => <PostCard key={post.slug} post={post} />)}</div>
    {list.length === 0 && (
      <div className="empty-state">
        <h2 className="type-subsection-title">검색 결과가 없습니다.</h2>
        <p className="type-small muted">다른 검색어로 찾아보세요.</p>
        <button type="button" className="button secondary" onClick={() => setQuery('')}>전체 글 보기</button>
      </div>
    )}
  </>;
}

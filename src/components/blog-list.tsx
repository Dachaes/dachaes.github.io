'use client';
import Link from 'next/link';
import { useState } from 'react';
import { posts } from '@/data/content';
import { Icon } from './icon';
export function BlogList() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('전체');
  const categories = ['전체', ...new Set(posts.map(p => p.category))];
  const filtered = posts.filter(p => (category === '전체' || category === p.category) && `${p.title} ${p.description} ${p.category}`.toLowerCase().includes(query.toLowerCase().trim()));
  return <><div className="blog-tools"><div className="filters" aria-label="글 카테고리">{categories.map(c => <button key={c} className={category === c ? 'filter active' : 'filter'} aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}</div><label className="search"><Icon name="search" size={19} /><input type="search" placeholder="글 검색" aria-label="글 검색" value={query} onChange={e => setQuery(e.target.value)} /></label></div><p className="result-count" aria-live="polite">{filtered.length}개의 기록</p><div className="post-list">{filtered.map(post => <Link href={`/blog/${post.slug}/`} className="post-row" key={post.slug}><div className="post-category">{post.category}<span>예시 글</span></div><div className="post-summary"><h2>{post.title}</h2><p>{post.description}</p></div><span className="post-date">{post.date}<small>{post.readTime} 읽기</small></span></Link>)}</div>{filtered.length === 0 && <div className="search-empty"><h2>검색 결과가 없습니다.</h2><p>다른 검색어나 카테고리로 찾아보세요.</p><button className="button secondary" onClick={() => { setQuery(''); setCategory('전체'); }}>전체 글 보기</button></div>}</>;
}

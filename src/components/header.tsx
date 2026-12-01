'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { profile } from '@/data/content';

export const navItems = [
  { href: '/', label: '홈' },
  { href: '/resume/', label: '이력서' },
  { href: '/portfolio/', label: '포트폴리오' },
  { href: '/blog/', label: '블로그' },
];

export function isCurrent(pathname: string, href: string) {
  if (href === '/') return pathname === '/' || pathname === '';
  return pathname.startsWith(href.replace(/\/$/, ''));
}

export function Header() {
  const pathname = usePathname();
  // 홈은 레퍼런스처럼 상단 바 없이 히어로가 첫 화면을 채웁니다.
  if (isCurrent(pathname, '/')) return null;
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="site-title-link">
          <span className="site-title">{profile.name}</span>
          <span className="site-subtitle">{profile.koreanRole}</span>
        </Link>
        <nav className="site-nav" aria-label="주 메뉴">
          {navItems.map(({ href, label }) => {
            const current = isCurrent(pathname, href);
            return <Link key={href} href={href} className={current ? 'site-nav-link current' : 'site-nav-link'} aria-current={current ? 'page' : undefined}>{label}</Link>;
          })}
        </nav>
      </div>
    </header>
  );
}

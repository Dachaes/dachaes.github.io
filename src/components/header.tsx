'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Icon } from './icon';

export function Header() {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => { setDark(document.documentElement.dataset.theme === 'dark'); }, []);
  const toggleTheme = () => {
    const theme = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try { localStorage.setItem('sohyeon-theme', theme); } catch {}
  };
  return <header className="header"><div className="header-inner">
    <Link href="/" className="wordmark" aria-label="소현 홈" onClick={() => setOpen(false)}>sohyeon<span>.</span></Link>
    <nav id="main-nav" className={open ? 'nav open' : 'nav'} aria-label="주 메뉴">
      {[["/", "홈"], ["/resume/", "이력서"], ["/portfolio/", "포트폴리오"], ["/blog/", "블로그"]].map(([href, label]) => <Link key={href} href={href} aria-current={(href === '/' ? pathname === '/' : pathname.startsWith(href.replace(/\/$/, ''))) ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
    </nav>
    <div className="header-actions"><button className="icon-button" onClick={toggleTheme} aria-label={dark ? '라이트 모드로 전환' : '다크 모드로 전환'}><Icon name={dark ? 'sun' : 'moon'} size={20} /></button><button className="icon-button mobile-menu" aria-expanded={open} aria-controls="main-nav" aria-label={open ? '메뉴 닫기' : '메뉴 열기'} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button></div>
  </div></header>;
}

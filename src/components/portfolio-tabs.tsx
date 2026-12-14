'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const tabs = [
  { href: '/portfolio/', label: '경력' },
  { href: '/portfolio/personal/', label: '개인' },
];

const trimSlash = (path: string) => path.replace(/\/$/, '');

export function PortfolioTabs() {
  const pathname = usePathname();
  return (
    <nav className="tabs" aria-label="포트폴리오 구분">
      {tabs.map(({ href, label }) => {
        const current = trimSlash(pathname) === trimSlash(href);
        return <Link key={href} href={href} scroll={false} className={current ? 'tab current' : 'tab'} aria-current={current ? 'page' : undefined}>{label}</Link>;
      })}
    </nav>
  );
}

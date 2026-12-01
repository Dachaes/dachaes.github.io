'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { profile } from '@/data/content';
import { isCurrent, navItems } from './header';
import { Icon } from './icon';

export function Footer() {
  const pathname = usePathname();
  const socials = [
    profile.email && { href: `mailto:${profile.email}`, icon: 'mail', label: 'Email' },
    profile.github && { href: profile.github, icon: 'github', label: 'GitHub' },
  ].filter(Boolean) as { href: string; icon: string; label: string }[];
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-row">
          <div className="footer-id">
            <p>{profile.name} · {profile.englishName}</p>
            {socials.length > 0 && <div className="social-list">{socials.map(s => <a key={s.label} href={s.href} className="social-link" target="_blank" rel="noreferrer" title={s.label}><Icon name={s.icon} size={15} /><span className="sr-only">{s.label}</span></a>)}</div>}
          </div>
          <nav className="footer-nav" aria-label="하단 메뉴">
            {navItems.map(({ href, label }) => <Link key={href} href={href} className={isCurrent(pathname, href) ? 'footer-link current' : 'footer-link'}>{label}</Link>)}
          </nav>
        </div>
        <p className="footer-legal">© 2026 {profile.englishName}. All rights reserved.</p>
      </div>
    </footer>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import localFont from 'next/font/local';
import { Header } from '@/components/header';
import './globals.css';

const paperlogy = localFont({
  src: [
    { path: '../../fonts/Paperlogy-1Thin.ttf', weight: '100', style: 'normal' },
    { path: '../../fonts/Paperlogy-2ExtraLight.ttf', weight: '200', style: 'normal' },
    { path: '../../fonts/Paperlogy-3Light.ttf', weight: '300', style: 'normal' },
    { path: '../../fonts/Paperlogy-4Regular.ttf', weight: '400', style: 'normal' },
    { path: '../../fonts/Paperlogy-5Medium.ttf', weight: '500', style: 'normal' },
    { path: '../../fonts/Paperlogy-6SemiBold.ttf', weight: '600', style: 'normal' },
    { path: '../../fonts/Paperlogy-7Bold.ttf', weight: '700', style: 'normal' },
    { path: '../../fonts/Paperlogy-8ExtraBold.ttf', weight: '800', style: 'normal' },
    { path: '../../fonts/Paperlogy-9Black.ttf', weight: '900', style: 'normal' },
  ],
  variable: '--font-paperlogy',
  display: 'swap',
});

export const metadata: Metadata = {
  title: { default: '전소현 | Developer & Notes', template: '%s | 전소현' },
  description: '프론트엔드 중심의 풀스택 개발자 전소현의 이력서, 포트폴리오, 개발 기록.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ko" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem('sohyeon-theme');document.documentElement.dataset.theme=t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light'}catch{}` }} /></head><body className={paperlogy.variable}><a className="skip-link" href="#main">본문으로 바로가기</a><Header /><main id="main">{children}</main><footer className="footer container"><div><Link className="wordmark" href="/">sohyeon<span>.</span></Link><p>만들고, 배우고, 기록합니다.</p></div><div className="footer-right"><nav aria-label="하단 메뉴"><Link href="/resume/">이력서</Link><Link href="/portfolio/">포트폴리오</Link><Link href="/blog/">블로그</Link></nav><small>© 2026 SOHYEON JEON</small></div></footer></body></html>;
}

import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { FloatingControls } from '@/components/floating-controls';
import './globals.css';

const paperlogy = localFont({
  src: [
    { path: '../../fonts/Paperlogy-3Light.ttf', weight: '300', style: 'normal' },
    { path: '../../fonts/Paperlogy-4Regular.ttf', weight: '400', style: 'normal' },
    { path: '../../fonts/Paperlogy-5Medium.ttf', weight: '500', style: 'normal' },
    { path: '../../fonts/Paperlogy-6SemiBold.ttf', weight: '600', style: 'normal' },
    { path: '../../fonts/Paperlogy-7Bold.ttf', weight: '700', style: 'normal' },
  ],
  variable: '--font-paperlogy',
  display: 'swap',
});

export const metadata: Metadata = {
  title: { default: '전소현 | Developer & Notes', template: '%s | 전소현' },
  description: '프론트엔드 중심의 풀스택 개발자 전소현의 이력서, 포트폴리오, 개발 기록.',
};

const themeScript = `try{var t=localStorage.getItem('sohyeon-theme');document.documentElement.dataset.theme=t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light'}catch{}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body className={paperlogy.variable}>
        <a className="skip-link" href="#main">본문으로 바로가기</a>
        <div className="site-shell">
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </div>
        <FloatingControls />
      </body>
    </html>
  );
}

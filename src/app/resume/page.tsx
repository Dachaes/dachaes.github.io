import type { Metadata } from 'next';
import { profile } from '@/data/content';

export const metadata: Metadata = { title: '이력서' };

// 임시 내용입니다. 실제 이력으로 교체해 주세요.
const sections = [
  { title: '소개', entries: [{ name: profile.koreanRole, body: profile.description }] },
  { title: '경력', entries: [
    { period: '20XX.XX – 재직 중', name: '회사 A · 프론트엔드 개발자', body: '서비스 화면 개발과 운영을 담당합니다.' },
    { period: '20XX.XX – 20XX.XX', name: '회사 B · 웹 개발자', body: '관리자 페이지와 API 연동을 담당했습니다.' },
  ] },
  { title: '기술 역량', entries: [
    { name: '프론트엔드', body: 'TypeScript, React, Next.js' },
    { name: '백엔드', body: 'Node.js, REST API, SQL' },
    { name: '도구', body: 'Git, GitHub Actions, Figma' },
  ] },
  { title: '학력 및 활동', entries: [
    { period: '20XX.XX – 20XX.XX', name: '학교 A · 전공명', body: '졸업' },
    { period: '20XX.XX', name: '자격증 A', body: '발급 기관' },
  ] },
];

export default function Resume() {
  return (
    <div className="page">
      <div className="page-heading">
        <p className="type-label-wide accent">RESUME</p>
        <h1 className="type-section-title">{profile.name}</h1>
        <p className="type-body muted">{profile.role}</p>
        <p className="type-small notice">화면 구성을 확인하기 위한 임시 내용입니다.</p>
      </div>
      {sections.map((s, i) => (
        <section key={s.title} className="resume-section">
          <div className="resume-side"><span className="type-caption muted">{String(i + 1).padStart(2, '0')}</span><h2 className="type-card-title">{s.title}</h2></div>
          <ul className="entry-list">
            {s.entries.map(e => (
              <li key={e.name}>
                {'period' in e && <p className="type-caption small-label">{e.period}</p>}
                <h3 className="type-card-title">{e.name}</h3>
                <p className="type-body muted">{e.body}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

import type { Metadata } from 'next';
import { profile } from '@/data/content';

export const metadata: Metadata = { title: '이력서' };

const sections = [
  { title: '소개', heading: profile.koreanRole, body: profile.description },
  { title: '경력 및 경험', label: 'CONTENTS TO COME', heading: '경험을 정리하고 있습니다.', body: '회사·기간·담당 역할과 주요 성과가 들어갈 공간입니다.' },
  { title: '기술 역량', heading: '사용 기술과 경험을 담을 예정입니다.', body: '실제로 사용한 기술과 활용 경험을 함께 소개합니다.' },
  { title: '학력 및 활동', body: '학력, 교육, 자격 및 활동 이력을 준비하고 있습니다.' },
];

export default function Resume() {
  return (
    <div className="page">
      <div className="page-heading">
        <p className="type-label-wide accent">RESUME</p>
        <h1 className="type-section-title">{profile.name}</h1>
        <p className="type-body muted">{profile.role}</p>
      </div>
      {sections.map((s, i) => (
        <section key={s.title} className="resume-section">
          <div className="resume-side"><span className="type-caption muted">{String(i + 1).padStart(2, '0')}</span><h2 className="type-card-title">{s.title}</h2></div>
          <div>
            {s.label && <p className="type-caption small-label">{s.label}</p>}
            {s.heading && <h3 className="type-card-title">{s.heading}</h3>}
            <p className="type-body muted">{s.body}</p>
          </div>
        </section>
      ))}
    </div>
  );
}

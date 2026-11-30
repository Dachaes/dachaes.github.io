import type { Metadata } from 'next';
import { profile } from '@/data/content';
export const metadata: Metadata = { title: '이력서' };
export default function Resume() {
  return <div className="container inner-page"><div className="page-heading"><p className="eyebrow">RESUME</p><h1>{profile.name}<span className="purple">.</span></h1><p>{profile.role}</p></div><section className="resume-section"><h2>소개</h2><div><h3>{profile.koreanRole}</h3><p>{profile.description}</p></div></section><section className="resume-section"><h2>경력 및 경험</h2><div className="empty-note"><span className="small-label">CONTENTS TO COME</span><h3>경험을 정리하고 있습니다.</h3><p>회사·기간·담당 역할과 주요 성과가 들어갈 공간입니다.</p></div></section><section className="resume-section"><h2>기술 역량</h2><div className="empty-note"><h3>사용 기술과 경험을 담을 예정입니다.</h3><p>실제로 사용한 기술과 활용 경험을 함께 소개합니다.</p></div></section><section className="resume-section"><h2>학력 및 활동</h2><div className="empty-note"><p>학력, 교육, 자격 및 활동 이력을 준비하고 있습니다.</p></div></section></div>;
}

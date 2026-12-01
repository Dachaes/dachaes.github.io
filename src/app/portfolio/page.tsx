import type { Metadata } from 'next';
import { Icon } from '@/components/icon';

export const metadata: Metadata = { title: '포트폴리오' };

const outline = ['프로젝트 소개', '역할과 기여', '문제 해결 과정', '결과와 배움'];

export default function Portfolio() {
  return (
    <div className="page">
      <div className="page-heading">
        <p className="type-label-wide accent">SELECTED WORK</p>
        <h1 className="type-section-title">포트폴리오</h1>
        <p className="type-body muted">무엇을 만들었는지, 어떤 고민으로 해결했는지 기록합니다.</p>
      </div>
      <section className="placeholder surface-card">
        <span className="pathway-icon"><Icon name="grid" size={24} /></span>
        <p className="type-label-wide accent">WORK IN PROGRESS</p>
        <h2 className="type-subsection-title">프로젝트 이야기를 준비하고 있습니다.</h2>
        <p className="type-body muted">프로젝트의 목적부터 맡은 역할, 기술적 고민과 결과까지.<br />실제 경험을 담은 포트폴리오가 이곳에 채워집니다.</p>
      </section>
      <ol className="outline">
        {outline.map((o, i) => <li key={o}><span className="type-caption muted">{String(i + 1).padStart(2, '0')}</span><span className="type-small">{o}</span></li>)}
      </ol>
    </div>
  );
}

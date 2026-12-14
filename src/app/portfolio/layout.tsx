import { PortfolioTabs } from '@/components/portfolio-tabs';

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="page">
      <div className="page-heading">
        <p className="type-label-wide accent">SELECTED WORK</p>
        <h1 className="type-section-title">포트폴리오</h1>
        <p className="type-body muted">무엇을 만들었는지, 어떤 고민으로 해결했는지 기록합니다.</p>
        <p className="type-small notice">화면 구성을 확인하기 위한 임시 내용입니다.</p>
      </div>
      <PortfolioTabs />
      {children}
    </div>
  );
}

import type { Metadata } from 'next';
import { Icon } from '@/components/icon';
export const metadata: Metadata = { title: '포트폴리오' };
export default function Portfolio() {
  return <div className="container inner-page"><div className="page-heading"><p className="eyebrow">SELECTED WORK</p><h1>포트폴리오<span className="purple">.</span></h1><p>무엇을 만들었는지, 어떤 고민으로 해결했는지 기록합니다.</p></div><section className="portfolio-placeholder"><span className="icon-box"><Icon name="grid" size={32} /></span><p className="eyebrow">WORK IN PROGRESS</p><h2>프로젝트 이야기를 준비하고 있습니다.</h2><p>프로젝트의 목적부터 맡은 역할, 기술적 고민과 결과까지.<br />실제 경험을 담은 포트폴리오가 이곳에 채워집니다.</p></section><div className="project-outline"><span>프로젝트 소개</span><span>역할과 기여</span><span>문제 해결 과정</span><span>결과와 배움</span></div></div>;
}

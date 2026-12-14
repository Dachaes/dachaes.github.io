import type { Metadata } from 'next';
import { ProjectList, type Project } from '@/components/project-list';

export const metadata: Metadata = { title: '포트폴리오' };

// 임시 내용입니다. 실제 프로젝트로 교체해 주세요.
const projects: Project[] = [
  {
    name: '업무 프로젝트 A', period: '20XX.XX – 20XX.XX · 회사 A',
    summary: '사용자용 웹 서비스의 화면을 개편한 프로젝트입니다.',
    problem: '화면마다 구현 방식이 달라 수정이 어려웠습니다.',
    solution: '공통 컴포넌트를 만들고 순차적으로 교체했습니다.',
    result: '유지보수 흐름이 단순해졌습니다.',
    skills: ['React', 'TypeScript'],
  },
  {
    name: '업무 프로젝트 B', period: '20XX.XX – 20XX.XX · 회사 B',
    summary: '내부 운영을 위한 관리자 페이지를 만든 프로젝트입니다.',
    problem: '반복 작업을 수작업으로 처리하고 있었습니다.',
    solution: '조회·수정·내보내기 화면을 구현했습니다.',
    result: '처리 과정이 한곳으로 모였습니다.',
    skills: ['Node.js', 'SQL'],
  },
];

export default function CareerPortfolio() {
  return <ProjectList projects={projects} />;
}

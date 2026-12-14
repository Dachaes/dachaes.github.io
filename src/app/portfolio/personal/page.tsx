import type { Metadata } from 'next';
import { ProjectList, type Project } from '@/components/project-list';

export const metadata: Metadata = { title: '개인 포트폴리오' };

// 임시 내용입니다. 실제 프로젝트로 교체해 주세요.
const projects: Project[] = [
  {
    name: '개인 프로젝트 A', period: '20XX.XX',
    summary: '이력과 기록을 한곳에 담는 개인 웹사이트입니다.',
    problem: '소개 자료와 글이 여러 곳에 흩어져 있었습니다.',
    solution: '정적 사이트로 구성해 GitHub Pages에 배포했습니다.',
    result: '서버 없이 운영할 수 있게 되었습니다.',
    skills: ['Next.js', 'GitHub Pages'],
  },
  {
    name: '개인 프로젝트 B', period: '20XX.XX',
    summary: '할 일과 학습 기록을 관리하는 연습용 앱입니다.',
    problem: '학습한 내용을 꾸준히 남기기 어려웠습니다.',
    solution: '입력 과정을 줄인 기록 화면을 만들었습니다.',
    result: '기록 흐름을 직접 설계해 보았습니다.',
    skills: ['React', 'IndexedDB'],
  },
];

export default function PersonalPortfolio() {
  return <ProjectList projects={projects} />;
}

// 실제 이력과 프로젝트는 이 파일에서 추가할 수 있습니다.
export const profile = {
  name: '전소현',
  englishName: 'Sohyeon Jeon',
  role: 'Frontend-focused Full-stack Developer',
  koreanRole: '프론트엔드 중심의 풀스택 개발자',
  // 값을 채우면 홈의 CHANNELS와 하단 아이콘에 자동으로 표시됩니다.
  email: '',
  github: '',
  tagline: '더 나은 사용 경험을 위해 고민합니다',
  intro: ['사용자의 불편을 살펴 개선점을 찾고,', '효율적인 방법으로 화면과 기능을 만듭니다.'],
  description: '사용자의 요구와 사용 흐름을 살펴 불편한 지점을 찾고, 해결 방법을 실제 기능으로 빠르게 구현합니다. React와 TypeScript를 중심으로 실시간 관제 화면과 데이터 시각화를 개발했으며, API 연동과 성능 개선을 통해 사용성과 효율을 함께 높여 왔습니다.',
};

export const values = [
  { icon: 'code', label: '프론트엔드' },
  { icon: 'layers', label: '풀스택' },
  { icon: 'pen', label: '기록' },
  { icon: 'share', label: '공유' },
];

export const reasons = [
  {
    title: '결과를 만들고,\n과정을 남기기 위해',
    body: [
      '무엇을 만들었는지만큼, 어떻게 만들어 왔는지도 중요하다고 생각합니다.',
      '이력과 기록을 함께 살펴볼 수 있도록 고민한 문제와 선택의 이유를 이곳에 남깁니다.',
    ],
    graphic: 'flow',
  },
  {
    title: '화면에서 시작해\n서비스 전체로',
    body: [
      '프론트엔드에서 시작해 서비스 전체로 시야를 넓혀 가고 있습니다.',
      '경험 속에서 얻은 배움을 하나씩 정리하며, 다음에 더 잘 만들기 위한 기준을 쌓아갑니다.',
    ],
    graphic: 'layers',
  },
];

export const pathways = [
  { href: '/resume/', icon: 'file', title: '이력서', description: '경험과 역량, 그리고 지금 집중하는 것' },
  { href: '/career/', icon: 'pen', title: '경력기술서', description: '맡은 업무와 성과를 자세히 정리한 기록' },
  { href: '/portfolio/', icon: 'grid', title: '포트폴리오', description: '문제를 발견하고 해결해 온 프로젝트' },
  { href: '/blog/', icon: 'book', title: '블로그', description: '개발하며 배운 것과 오래 남기고 싶은 생각' },
];

export type Post = {
  slug: string;
  title: string;
  category: string;
  tags: string[];
  description: string;
  date: string; // YYYY-MM-DD
  readTime: string;
  sample?: boolean;
  cover?: string;
  sections: { heading: string; body: string }[];
};

export const posts: Post[] = [
  {
    slug: 'hello-world', title: '개발의 과정이 쌓이는 공간', category: '기록', tags: ['시작', '회고'],
    description: '이력과 프로젝트, 그리고 배움의 기록을 한곳에 담습니다.',
    date: '2026-11-30', readTime: '2분', sample: true,
    sections: [
      { heading: '기록을 시작하며', body: '이 글은 블로그 화면을 확인하기 위한 예시 글입니다. 실제 경험을 담은 첫 글로 자유롭게 교체해 주세요.' },
      { heading: '이 공간에 담을 것들', body: '프로젝트를 만들며 고민한 문제, 선택한 해결 방법, 그 과정에서 배운 내용을 기록하려 합니다. 결과물뿐 아니라 결정에 이르기까지의 맥락도 함께 남기는 공간입니다.' },
      { heading: '작은 배움부터 차근차근', body: '짧은 문제 해결 기록부터 프로젝트 회고까지, 다시 꺼내 볼 수 있는 글을 쌓아갑니다. 각 글은 검색과 정렬로 찾아볼 수 있습니다.' },
    ],
  },
  {
    slug: 'building-this-space', title: '이력서와 블로그를 하나의 사이트로', category: '개발', tags: ['Next.js', 'GitHub Pages'],
    description: 'Next.js와 GitHub Pages로 구성한 개인 웹사이트의 구조를 소개합니다.',
    date: '2026-11-29', readTime: '3분', sample: true,
    sections: [
      { heading: '한곳에서 연결되는 소개와 기록', body: '이 사이트는 소개, 이력서, 경력기술서, 포트폴리오, 블로그로 이루어져 있습니다. 홈에서 전체 모습을 살펴보고 각 페이지에서 자세한 내용을 읽을 수 있도록 구성했습니다. 화면 구성을 안내하는 예시 글입니다.' },
      { heading: '서버 없이 배포하기', body: 'Next.js의 정적 내보내기를 사용해 페이지를 HTML 파일로 생성합니다. 빌드 결과인 out 폴더를 GitHub Pages에 배포하므로 별도의 애플리케이션 서버가 필요하지 않습니다.' },
      { heading: '콘텐츠를 업데이트하는 방법', body: '현재 글은 src/data/content.ts에서 관리합니다. 글을 추가한 후 다시 빌드하면 목록과 상세 페이지가 함께 생성됩니다. 검색과 정렬은 브라우저에서 동작합니다.' },
    ],
  },
];

/** 최신 글이 먼저 오도록 정렬된 목록 */
export const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));

export function formatDate(date: string) {
  const [y, m, d] = date.split('-').map(Number);
  return `${y}년 ${m}월 ${d}일`;
}

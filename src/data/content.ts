// 실제 이력과 프로젝트는 이 파일에서 추가할 수 있습니다.
export const profile = {
  name: '전소현',
  englishName: 'SOHYEON JEON',
  role: 'Frontend-focused Full-stack Developer',
  koreanRole: '프론트엔드 중심의 풀스택 개발자',
  email: '',
  github: '',
  intro: '사용자와 가장 가까운 화면부터, 그 뒤의 흐름까지.',
  description: '프론트엔드를 중심으로 서비스 전체를 바라봅니다. 이곳에 만들어 온 것들과 개발하며 배운 내용을 차곡차곡 기록합니다.',
};

export const posts = [
  {
    slug: 'hello-world', title: '개발의 과정이 쌓이는 공간', category: '기록',
    description: '이력과 프로젝트, 그리고 배움의 기록을 한곳에 담습니다.',
    date: '2026.11.30', readTime: '2분', sample: true,
    sections: [
      { heading: '기록을 시작하며', body: '이 글은 블로그 화면을 확인하기 위한 예시 글입니다. 실제 경험을 담은 첫 글로 자유롭게 교체해 주세요.' },
      { heading: '이 공간에 담을 것들', body: '프로젝트를 만들며 고민한 문제, 선택한 해결 방법, 그 과정에서 배운 내용을 기록하려 합니다. 결과물뿐 아니라 결정에 이르기까지의 맥락도 함께 남기는 공간입니다.' },
      { heading: '작은 배움부터 차근차근', body: '짧은 문제 해결 기록부터 프로젝트 회고까지, 다시 꺼내 볼 수 있는 글을 쌓아갑니다. 각 글은 카테고리와 검색을 통해 찾아볼 수 있습니다.' },
    ],
  },
  {
    slug: 'building-this-space', title: '이력서와 블로그를 하나의 사이트로', category: '개발',
    description: 'Next.js와 GitHub Pages로 구성한 개인 웹사이트의 구조를 소개합니다.',
    date: '2026.11.30', readTime: '3분', sample: true,
    sections: [
      { heading: '한곳에서 연결되는 소개와 기록', body: '이 사이트는 소개, 이력서, 포트폴리오, 블로그로 이루어져 있습니다. 홈에서 전체 모습을 살펴보고 각 페이지에서 자세한 내용을 읽을 수 있도록 구성했습니다. 화면 구성을 안내하는 예시 글입니다.' },
      { heading: '서버 없이 배포하기', body: 'Next.js의 정적 내보내기를 사용해 페이지를 HTML 파일로 생성합니다. 빌드 결과인 out 폴더를 GitHub Pages에 배포하므로 별도의 애플리케이션 서버가 필요하지 않습니다.' },
      { heading: '콘텐츠를 업데이트하는 방법', body: '현재 글은 src/data/content.ts에서 관리합니다. 글을 추가한 후 다시 빌드하면 목록과 상세 페이지가 함께 생성됩니다. 검색과 카테고리 필터는 브라우저에서 동작합니다.' },
    ],
  },
];

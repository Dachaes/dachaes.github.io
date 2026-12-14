import type { Metadata } from 'next';

export const metadata: Metadata = { title: '경력기술서' };

// 임시 내용입니다. 실제 경력으로 교체해 주세요.
const careers = [
  {
    company: '회사 A', period: '20XX.XX – 재직 중', role: '프론트엔드 개발자',
    projects: [
      {
        name: '서비스 화면 개편',
        tasks: ['공통 UI 컴포넌트 설계와 구현', '주요 화면의 상태 관리 구조 정리'],
        results: ['화면 개발에 걸리는 시간 단축 (수치 입력 예정)'],
        skills: ['TypeScript', 'React', 'Next.js'],
      },
      {
        name: '성능 개선',
        tasks: ['초기 로딩 구간 측정과 원인 분석', '이미지와 번들 최적화'],
        results: ['첫 화면 표시 시간 개선 (수치 입력 예정)'],
        skills: ['Next.js', 'Lighthouse'],
      },
    ],
  },
  {
    company: '회사 B', period: '20XX.XX – 20XX.XX', role: '웹 개발자',
    projects: [
      {
        name: '관리자 페이지 구축',
        tasks: ['데이터 조회·수정 화면 개발', 'API 설계 협의와 연동'],
        results: ['반복 업무 처리 방식 개선 (내용 입력 예정)'],
        skills: ['JavaScript', 'Node.js', 'SQL'],
      },
    ],
  },
];

export default function Career() {
  return (
    <div className="page">
      <div className="page-heading">
        <p className="type-label-wide accent">CAREER DESCRIPTION</p>
        <h1 className="type-section-title">경력기술서</h1>
        <p className="type-body muted">회사별로 맡은 업무와 성과를 정리합니다.</p>
        <p className="type-small notice">화면 구성을 확인하기 위한 임시 내용입니다.</p>
      </div>
      {careers.map(c => (
        <section key={c.company} className="resume-section">
          <div>
            <h2 className="type-card-title">{c.company}</h2>
            <p className="type-small muted">{c.role}</p>
            <p className="type-caption muted">{c.period}</p>
          </div>
          <ul className="entry-list">
            {c.projects.map(p => (
              <li key={p.name}>
                <h3 className="type-card-title">{p.name}</h3>
                <p className="type-caption small-label">담당 업무</p>
                <ul className="type-small muted dash-list">{p.tasks.map(t => <li key={t}>{t}</li>)}</ul>
                <p className="type-caption small-label">주요 성과</p>
                <ul className="type-small muted dash-list">{p.results.map(r => <li key={r}>{r}</li>)}</ul>
                <div className="content-card-tags entry-tags">{p.skills.map(s => <span key={s} className="content-card-tag type-caption">{s}</span>)}</div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

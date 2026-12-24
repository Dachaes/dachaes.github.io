import type { Metadata } from 'next';
import { SkillLogo } from '@/components/skill-logo';

export const metadata: Metadata = { title: '이력서' };

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const header = {
  name: '전소현',
  headline: '사용자의 가치를 찾고, 팀과 같이 코드로 풀어내는 소프트웨어 엔지니어',
  intro: ['사용자가 안정적으로 쓸 수 있는 서비스를 설계하고 개발합니다.', '문제의 원인을 근거로써 해결하고, 정리합니다.'],
  email: 'tamizy@naver.com',
  github: { label: '@dachaes', url: 'https://github.com/dachaes' },
};

/** "2025. 5" 같은 연·월 문자열을 월 단위 숫자로 바꿉니다. "현재"는 오늘 날짜의 연·월입니다. */
function toMonthIndex(value: string) {
  const text = value.trim();
  if (text === '현재') {
    const now = new Date();
    return now.getFullYear() * 12 + now.getMonth();
  }
  const match = text.match(/^(\d{4})\.\s*(\d{1,2})$/);
  if (!match) throw new Error(`기간 형식을 읽을 수 없습니다: "${value}"`);
  return Number(match[1]) * 12 + Number(match[2]) - 1;
}

/** "2024. 11 – 2025. 5" 같은 기간을 "6개월", "1년 2개월" 형태로 바꿉니다. */
function formatDuration(period: string) {
  const [start, end] = period.split(/\s*[–-]\s*/);
  const months = toMonthIndex(end) - toMonthIndex(start);
  const years = Math.floor(months / 12);
  const rest = months % 12;
  if (years === 0) return `${rest}개월`;
  return rest === 0 ? `${years}년` : `${years}년 ${rest}개월`;
}

const careers = [
  {
    period: '2025. 5 – 현재', type: '정규직',
    company: '시티아이랩(주) 기업부설연구소', role: '연구원 / 소프트웨어 엔지니어',
    summary: '교통·안전 도메인의 프론트엔드 개발 및 풀스택 유지보수',
    tasks: [
      '실시간 관제 시스템과 디지털 트윈 서비스의 UI/UX 설계 및 프론트엔드 개발',
      '24시간 무인 운영 환경의 성능·안정성 개선과 장애 복구 구조 설계',
      'API 연동·상태 관리 구조를 설계하고, 팀이 이어서 개발할 수 있도록 구조화',
      '영상 스트리밍, 대용량 데이터 처리 등 서버 연계 구조 개선 및 백엔드 개발자와 협업',
      '외부 장비 연동(Modbus 통신)과 엣지보드 AI 모델 동작 검증, 시험 데이터 분석',
      '현장 이슈 분석과 프론트엔드·백엔드 유지보수, 신규 기능 개발을 풀스택으로 담당',
    ],
    skills: ['React', 'SvelteKit', 'TypeScript', 'FastAPI', 'Python'],
  },
  {
    period: '2024. 11 – 2025. 5', type: '파트타임 계약직',
    company: '(주)누리라인 연구개발팀', role: '연구원 / 전장·배선 설계 엔지니어',
    summary: '전장·배선 설계, 문서 업무',
    tasks: [],
    skills: ['AutoCAD', 'SolidWorks', 'Word', 'PowerPoint'],
  },
  {
    period: '2020. 9 – 2021. 11', type: '정규직',
    company: '(주)누리라인 연구개발팀', role: '연구원 / 전장·배선 설계 엔지니어',
    summary: '전장·배선 설계',
    tasks: [],
    skills: ['AutoCAD', 'SolidWorks'],
  },
];

const skills = [
  { label: '프론트엔드 (핵심)', value: 'React, TypeScript, JavaScript, Vite' },
  { label: '프론트엔드 (경험)', value: 'Next.js, SvelteKit, PyQt, NiceGUI' },
  { label: '백엔드 (경험)', value: 'FastAPI, Python, PostgreSQL' },
  { label: '상태 관리·데이터 통신', value: 'TanStack Query, Redux Toolkit, REST API, WebSocket' },
  { label: '시각화·3D', value: 'Canvas API, ECharts, Recharts, Three.js, Unity, QGIS' },
  { label: '데스크톱·배포', value: 'Electron, PyQt, PyInstaller' },
  { label: '협업·디자인', value: 'Swagger, Git, Jira, Notion, Figma' },
  { label: 'AI 활용', value: '요구사항 분석, UI 디자인 고도화, 코드 검토 및 분석, 테스트 관점 점검, 문서화' },
];

const projects = [
  {
    period: '2026. 12 – 현재', status: '개발 중',
    title: '음식 심부 온도 추정 및 관제 솔루션 개발',
    body: '열화상·RGB 일체형 카메라 영상을 컴퓨터 비전·머신러닝으로 분석해 음식의 심부 온도(품온)를 추정하고 관제하는 솔루션 개발',
  },
  {
    period: '2026. 9 – 현재', status: '개발 중',
    title: '화재 현장 위험도 관제 시스템 개발',
    body: '도면과 센서 데이터를 연계해 공간별 위험 상태를 파악하고, 위험도 분석 결과를 시각화해 화재 현장의 안전한 진입 판단을 지원하는 시스템 개발',
  },
  { 
    period: '2026. 7 – 현재', status: '개발 중',
    title: '보차 혼용 도로의 보행자 사고위험 예측 및 바닥조명 연계 안전유도 솔루션 개발',
    body: '현장에 설치된 다중 카메라에서 검지한 객체 간 상관관계를 분석해 위험도를 예측하고, 바닥조명과 연계해 안전한 행동을 유도하는 솔루션 개발',
  },
  {
    period: '2025. 5 – 현재', status: '배포 및 유지보수',
    title: '실시간 화재 감지 시스템 개발',
    body: '가시광·열화상 카메라와 이기종 센서를 통합해 영상·온도 데이터를 실시간 분석하고, ROI 관리, AI 모델의 화재·연기·사람 탐지 결과 시각화, 이상 상태 등을 제공하는 관제 시스템 개발',
  },
  {
    period: '2025. 7 – 2026. 1', status: '',
    title: '교차로 신호 운영 분석 소프트웨어 개발',
    body: '교차로 신호 최적화 전·후의 차량 흐름을 3D로 시뮬레이션하고, 성능 비교 및 통계를 제공하는 소프트웨어 개발',
  },
];

const timeline: { title: string; items: { date: string; name: string; detail?: string }[] }[] = [
  { title: '교육', items: [
    { date: '2023. 7 – 2024. 6', name: '삼성 청년 SW 아카데미 10기 (SSAFY)' },
    { date: '2016. 3 – 2021. 2', name: '한국기술교육대학교', detail: '전기·전자·통신공학부 전자공학과 학사' },
    { date: '2013. 3 – 2016. 2', name: '청주대성고등학교' },
  ] },
  { title: '자격증', items: [
    { date: '2026. 12. 18.', name: '정보처리기사' },
    { date: '2026. 9. 11.', name: 'SQLD (SQL Developer)' },
    { date: '2010. 3. 5.', name: '워드프로세서 2급' },
    { date: '2009. 8. 14.', name: 'DIAT 워드프로세서 고급', detail: '198점' },
    { date: '2009. 3. 20.', name: 'DIAT 프리젠테이션 고급', detail: '194점' },
  ] },
  { title: '수상', items: [
    { date: '2023. 11', name: '삼성 청년 SW 아카데미 1학기 프로젝트 최우수상' },
  ] },
  { title: '어학', items: [
    { date: '일본어', name: '청해·작문 가능, 기초 회화 가능' },
    { date: '영어', name: '독해·작문 가능, 기초 청해 가능' },
  ] },
];

function Side({ index, title, sub }: { index: number; title: string; sub?: string }) {
  return (
    <div className="resume-side">
      <span className="type-caption resume-side-index">{String(index).padStart(2, '0')}</span>
      <div>
        <h2 className="type-card-title">{title}</h2>
        {sub && <p className="type-caption muted resume-side-sub">{sub}</p>}
      </div>
    </div>
  );
}

export default function Resume() {
  let n = 0;
  return (
    <div className="page">
      <header className="page-heading resume-heading">
        <div className="resume-heading-copy">
          <p className="type-label-wide accent">RESUME</p>
          <h1 className="type-section-title">{header.name}</h1>
          <p className="type-body resume-headline">{header.headline}</p>
          <p className="type-body muted">{header.intro.map(line => <span key={line} className="resume-intro-line">{line}</span>)}</p>
          <dl className="type-small resume-contact">
            <div><dt>이메일</dt><dd><a href={`mailto:${header.email}`}>{header.email}</a></dd></div>
            <div><dt>GitHub</dt><dd><a href={header.github.url} target="_blank" rel="noreferrer">{header.github.label}</a></dd></div>
          </dl>
        </div>
        <img className="resume-photo" src={`${basePath}/resume/profile.jpg`} alt={`${header.name} 프로필 사진`} width={413} height={531} />
      </header>

      <section className="resume-section">
        <Side index={++n} title="경력" sub="개발 1년 7개월 · 비개발 1년 8개월" />
        <ul className="entry-list">
          {careers.map(c => (
            <li key={c.period} className="career">
              <div className="career-meta">
                <p className="type-caption small-label resume-date">{c.period}</p>
                <p className="type-caption muted">{formatDuration(c.period)} · {c.type}</p>
              </div>
              <h3 className="type-card-title">{c.company} <span className="muted career-role">– {c.role}</span></h3>
              <p className="type-body muted">{c.summary}</p>
              {c.tasks.length > 0 && <ul className="type-small resume-bullets">{c.tasks.map(t => <li key={t}>{t}</li>)}</ul>}
              <ul className="resume-chips">{c.skills.map(s => <li key={s} className="type-caption content-card-tag"><SkillLogo name={s} />{s}</li>)}</ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="resume-section">
        <Side index={++n} title="기술 및 도구" />
        <dl className="resume-skills">
          {skills.map(s => (
            <div key={s.label}>
              <dt className="type-small">{s.label}</dt>
              <dd className="type-caption resume-skill-list">
                {s.value.split(', ').map(name => <span key={name} className="content-card-tag resume-skill"><SkillLogo name={name} />{name}</span>)}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="resume-section">
        <Side index={++n} title="주요 프로젝트" />
        <ul className="entry-list">
          {projects.map(p => (
            <li key={p.title}>
              <p className="type-caption small-label resume-date">{p.period}{p.status && <span className="resume-status">{p.status}</span>}</p>
              <h3 className="type-card-title">{p.title}</h3>
              <p className="type-small muted">{p.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {timeline.map(group => (
        <section key={group.title} className="resume-section">
          <Side index={++n} title={group.title} />
          <ul className="resume-rows">
            {group.items.map(item => (
              <li key={item.name}>
                <span className="type-caption accent resume-date">{item.date}</span>
                <span className="type-small">
                  {item.name}
                  {item.detail && <span className="muted"> · {item.detail}</span>}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

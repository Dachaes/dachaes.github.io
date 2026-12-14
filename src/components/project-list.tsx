export type Project = {
  name: string;
  period: string;
  summary: string;
  problem: string;
  solution: string;
  result: string;
  skills: string[];
};

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="project-grid">
      {projects.map(p => (
        <li key={p.name} className="project-card surface-card">
          <p className="type-caption muted">{p.period}</p>
          <h2 className="type-card-title">{p.name}</h2>
          <p className="type-small muted">{p.summary}</p>
          <dl className="project-detail type-small">
            <dt>문제</dt><dd>{p.problem}</dd>
            <dt>해결</dt><dd>{p.solution}</dd>
            <dt>결과</dt><dd>{p.result}</dd>
          </dl>
          <div className="content-card-tags">{p.skills.map(s => <span key={s} className="content-card-tag type-caption">{s}</span>)}</div>
        </li>
      ))}
    </ul>
  );
}

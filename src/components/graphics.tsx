/** 사진 대신 쓰는 추상 그래픽. 색은 모두 테마 변수를 따르므로 다크 모드에서도 자연스럽습니다. */

export function PortraitGraphic() {
  return (
    <svg className="portrait-graphic" viewBox="0 0 250 350" role="img" aria-label="소현의 이니셜을 담은 추상 그래픽">
      <rect x="0.5" y="0.5" width="249" height="349" rx="6" className="g-surface" />
      <path d="M25 350V150a100 100 0 0 1 200 0v200" className="g-line-soft" />
      <path d="M55 350V158a70 70 0 0 1 140 0v192" className="g-line" />
      <circle cx="125" cy="150" r="44" className="g-fill-soft" />
      <text x="125" y="166" textAnchor="middle" className="g-monogram">sh</text>
      <circle cx="176" cy="132" r="3.5" className="g-dot" />
      <path d="M40 300h170" className="g-line-soft" />
      <text x="125" y="324" textAnchor="middle" className="g-caption">SOHYEON JEON</text>
    </svg>
  );
}

export function ReasonGraphic({ kind }: { kind: string }) {
  if (kind === 'layers') {
    return (
      <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {[0, 1, 2].map(i => (
          <path key={i} d={`M200 ${52 + i * 34}l120 34-120 34-120-34z`} className={i === 0 ? 'g-fill-soft g-line' : 'g-line-soft'} />
        ))}
        <path d="M200 86v136" className="g-line-dash" />
        <circle cx="200" cy="86" r="4" className="g-dot" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M-10 160C60 160 70 70 140 70s80 90 150 90 80-80 130-80" className="g-line" />
      <path d="M-10 185C70 185 80 105 150 105s80 80 150 80 70-60 110-60" className="g-line-soft" />
      {[[70, 112], [140, 70], [215, 116], [290, 160]].map(([x, y], i) => (
        <g key={i}><circle cx={x} cy={y} r="14" className="g-fill-soft" /><circle cx={x} cy={y} r="3.5" className="g-dot" /></g>
      ))}
    </svg>
  );
}

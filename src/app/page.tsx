import Link from 'next/link';
import { Icon } from '@/components/icon';
import { PostCard } from '@/components/post-card';
import { PortraitGraphic, ReasonGraphic } from '@/components/graphics';
import { pathways, profile, reasons, sortedPosts, values } from '@/data/content';

function SectionLabel({ children }: { children: string }) {
  return <div className="section-label"><p className="type-label-wide">{children}</p><span /></div>;
}

export default function Home() {
  const channels = [
    profile.email && { href: `mailto:${profile.email}`, icon: 'mail', title: 'Email', description: '메일로 편하게 연락 주세요', external: true },
    profile.github && { href: profile.github, icon: 'github', title: 'GitHub', description: '작업한 코드를 살펴볼 수 있어요', external: true },
    { href: '/resume/', icon: 'file', title: 'Resume', description: '경험과 역량을 정리했어요', external: false },
    { href: '/blog/', icon: 'book', title: 'Blog', description: '배운 것을 기록하고 있어요', external: false },
  ].filter(Boolean) as { href: string; icon: string; title: string; description: string; external: boolean }[];

  return <>
    {/* HERO */}
    <section className="hero">
      <div className="wrap">
        <div className="hero-frame">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="accent-bar" />
              <p className="type-body hero-tagline">{profile.tagline}</p>
              <h1 className="type-display">{profile.name}</h1>
              <p className="type-body hero-intro">{profile.intro.map(line => <span key={line}>{line} </span>)}</p>
            </div>
            <div className="hero-portrait">
              <span className="hero-portrait-line-h" />
              <span className="hero-portrait-line-v" />
              <PortraitGraphic />
            </div>
          </div>
          <ul className="value-strip">
            {values.map(v => <li key={v.label}><span className="value-icon"><Icon name={v.icon} /></span><span className="type-small value-label">{v.label}</span></li>)}
          </ul>
        </div>
      </div>
    </section>

    {/* ABOUT */}
    <section className="about">
      <div className="wrap">
        <SectionLabel>ABOUT THIS SPACE</SectionLabel>
        <div className="about-grid">
          {reasons.map((r, i) => (
            <article key={r.title} className={i % 2 ? 'reason reverse' : 'reason'}>
              <div className="reason-text">
                <p className="type-caption reason-index">{String(i + 1).padStart(2, '0')}</p>
                <h2 className="type-section-title reason-title">{r.title}</h2>
                <div className="type-body reason-copy">{r.body.map(p => <p key={p}>{p}</p>)}</div>
              </div>
              <figure className="reason-graphic"><ReasonGraphic kind={r.graphic} /></figure>
            </article>
          ))}
        </div>
      </div>
    </section>

    {/* EXPLORE */}
    <section className="block">
      <div className="wrap">
        <div className="block-frame">
          <div className="block-heading">
            <div>
              <p className="type-label-wide accent">EXPLORE</p>
              <h2 className="type-section-title">필요한 맥락에 따라<br />살펴보세요</h2>
            </div>
            <p className="type-small muted">이력서, 경력기술서, 포트폴리오, 블로그에서 조금 더 자세한 이야기를 만날 수 있습니다.</p>
          </div>
          <div className="pathways">
            {pathways.map((p, i) => (
              <Link key={p.href} href={p.href} className="pathway">
                <span className="pathway-icon"><Icon name={p.icon} size={22} /></span>
                <span className="type-caption pathway-index">{String(i + 1).padStart(2, '0')}</span>
                <span className="pathway-text">
                  <span className="type-card-title">{p.title}</span>
                  <span className="type-small muted">{p.description}</span>
                </span>
                <span className="pathway-arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* LATEST NOTES */}
    <section className="block block-tint">
      <div className="wrap">
        <div className="block-heading compact">
          <div>
            <p className="type-label-wide accent">LATEST NOTES</p>
            <h2 className="type-section-title">최근 기록</h2>
          </div>
          <Link href="/blog/" className="type-small text-link">전체 글 보기 ↗</Link>
        </div>
        <div className="post-list">{sortedPosts.slice(0, 3).map(post => <PostCard key={post.slug} post={post} headingLevel="h3" />)}</div>
      </div>
    </section>

    {/* CONTACT */}
    <section className="block">
      <div className="wrap">
        <div className="block-frame contact">
          <div className="contact-copy">
            <p className="type-label-wide accent">CONTACT</p>
            <h2 className="type-section-title">함께 이야기 나누고 싶다면<br />언제든 편하게 찾아 주세요.</h2>
            <ul className="type-small dash-list">
              <li>프로젝트나 협업 제안은 언제든 환영합니다.</li>
              <li>작업한 내용과 배움은 블로그에서 확인할 수 있습니다.</li>
            </ul>
          </div>
          <div>
            <p className="type-caption channels-label">CHANNELS</p>
            <div className="channels">
              {channels.map(c => {
                const inner = <>
                  <span className="channel-icon"><Icon name={c.icon} size={18} /></span>
                  <span className="channel-text"><span className="type-small channel-title">{c.title}</span><span className="type-caption muted">{c.description}</span></span>
                  <span className="channel-arrow" aria-hidden="true">↗</span>
                </>;
                return c.external
                  ? <a key={c.title} href={c.href} className="channel" target="_blank" rel="noreferrer">{inner}</a>
                  : <Link key={c.title} href={c.href} className="channel">{inner}</Link>;
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  </>;
}

import Link from 'next/link'
import Image from 'next/image'

const PATHS = [
  { id: 'ML-ENG', title: 'ML Engineer', blurb: 'From linear algebra to production LLM systems. The most in-demand role in the industry.', weeks: '24 WK', nodes: '28 NODES', level: 'INTERMEDIATE' },
  { id: 'FS-DEV', title: 'Full-Stack Dev', blurb: 'Modern web stack — TypeScript, React, Node, edge infra. AI-augmented development patterns.', weeks: '18 WK', nodes: '22 NODES', level: 'BEGINNER–MID' },
  { id: 'DEVOPS', title: 'DevOps / MLOps', blurb: 'Infra, CI/CD, model serving, observability. The plumbing that keeps AI systems running in prod.', weeks: '16 WK', nodes: '19 NODES', level: 'INTERMEDIATE' },
  { id: 'DATA-E', title: 'Data Engineer', blurb: 'Pipelines, warehouses, feature stores, streaming. Building the data layer for ML to run on.', weeks: '14 WK', nodes: '17 NODES', level: 'INTERMEDIATE' },
  { id: 'AI-PM', title: 'AI Product Manager', blurb: 'Evals, benchmarks, roadmapping, working with model teams. The PM role is different now.', weeks: '12 WK', nodes: '15 NODES', level: 'BEGINNER' },
  { id: 'FOUND', title: 'Founder / Builder', blurb: 'Technical co-founder curriculum — MVP architecture, AI integration, fundraising narrative.', weeks: '20 WK', nodes: '24 NODES', level: 'ADVANCED' },
]

const NODES = [
  { id: 'ML-101', x: 80, y: 60, done: true },
  { id: 'ML-102', x: 200, y: 40, done: true },
  { id: 'ML-103', x: 320, y: 80, done: true },
  { id: 'ML-104', x: 200, y: 140, done: true },
  { id: 'ML-201', x: 420, y: 50, current: true },
  { id: 'ML-202', x: 520, y: 100 },
  { id: 'ML-203', x: 440, y: 160 },
  { id: 'ML-301', x: 620, y: 60 },
  { id: 'ML-302', x: 620, y: 160 },
]

const EDGES = [
  [0,1],[1,2],[0,3],[3,1],[2,4],[1,4],[4,5],[4,6],[5,7],[6,8],[7,8]
]

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="uk-hero">
        <div className="uk-hero-eyebrow">
          <span className="uk-dot" />
          For developers with a gap since AI
        </div>
        <h1 className="uk-hero-title">
          Relearn, on purpose.<br />
          <em>Without the bootcamp debt.</em>
        </h1>
        <p className="uk-hero-sub">
          Map where you are. Pick where you&rsquo;re going. We&rsquo;ll sequence the rest &mdash;
          courses, papers, projects, people.
        </p>
        <div className="uk-hero-ctas">
          <Link href="/auth?mode=signup" className="uk-btn-primary uk-btn-lg">Map your stack →</Link>
          <Link href="/paths" className="uk-btn-secondary uk-btn-lg">See all paths</Link>
        </div>
        <div className="uk-hero-meta">
          <span>FREE TO START</span><span>·</span>
          <span>NO CARD</span><span>·</span>
          <span>12K LEARNERS</span>
        </div>
        <div className="uk-hero-illo">
          <Image src="/assets/illustration-skill-graph.svg" alt="" width={480} height={360} />
        </div>
      </section>

      {/* PATHS */}
      <section className="uk-section" style={{ paddingTop: 0 }}>
        <div className="uk-section-head-row">
          <div>
            <div className="uk-eyebrow">01 · LEARNING PATHS</div>
            <h2 className="uk-h2-serif">Six paths. One graph. Your sequence.</h2>
          </div>
          <p className="uk-section-note">Each path is a curated sequence of skill nodes — not a course catalog.</p>
        </div>
        <div className="uk-paths-grid">
          {PATHS.map(p => (
            <Link key={p.id} href={`/paths`} className="uk-path-card">
              <div className="uk-path-head">
                <span className="uk-mono-label">{p.id}</span>
                <span className="uk-mono-label">{p.level}</span>
              </div>
              <h3 className="uk-path-title">{p.title}</h3>
              <p className="uk-path-blurb">{p.blurb}</p>
              <div className="uk-path-foot">
                <span>{p.weeks} · {p.nodes}</span>
                <span className="uk-arrow">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SKILL GRAPH */}
      <section className="uk-section" style={{ paddingTop: 0 }}>
        <div className="uk-section-head">
          <div className="uk-eyebrow">02 · SKILL GRAPH</div>
          <h2 className="uk-h2-serif">One graph for modern tech.</h2>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 17, color: 'var(--ink-2)', marginTop: 12, maxWidth: '50ch' }}>
            Dependencies made visible. See what unlocks what — and where you actually are.
          </p>
        </div>
        <div className="uk-graph-canvas">
          <svg className="uk-graph-svg" viewBox="0 0 720 240" fill="none" xmlns="http://www.w3.org/2000/svg">
            {EDGES.map(([a, b], i) => (
              <line key={i}
                x1={NODES[a].x} y1={NODES[a].y}
                x2={NODES[b].x} y2={NODES[b].y}
                stroke={NODES[a].done && NODES[b].done ? '#0E0F0B' : '#D8D2C2'}
                strokeWidth={NODES[a].done && NODES[b].done ? 2 : 1.5}
                strokeDasharray={NODES[a].done && NODES[b].done ? undefined : '4 4'}
              />
            ))}
            {NODES.map((n, i) => (
              <g key={i}>
                <circle cx={n.x} cy={n.y} r={18}
                  fill={n.done ? '#0E0F0B' : n.current ? '#D4FF3F' : '#FFFFFF'}
                  stroke="#0E0F0B" strokeWidth={n.current ? 2 : 1.5}
                />
                <text x={n.x} y={n.y + 1} textAnchor="middle" dominantBaseline="middle"
                  fill={n.done ? '#D4FF3F' : n.current ? '#0E0F0B' : '#6E6E64'}
                  fontSize={7} fontFamily="JetBrains Mono, monospace" fontWeight="600"
                >{n.id.split('-')[1]}</text>
                <text x={n.x} y={n.y + 30} textAnchor="middle"
                  fill="#6E6E64" fontSize={8} fontFamily="JetBrains Mono, monospace"
                >{n.id}</text>
              </g>
            ))}
          </svg>
          <div className="uk-graph-legend">
            <span><span className="dot ink" />Completed</span>
            <span><span className="dot lime" />Current</span>
            <span><span className="dot outline" />Locked</span>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="uk-testimonial">
        <div className="uk-eyebrow">03 · FROM THE COMMUNITY</div>
        <blockquote className="uk-quote">
          &ldquo;I had a CS degree from 2014. Eight months with [BRAND] and I had an{' '}
          <span className="uk-marker">ML Engineer offer at 2× my previous salary.</span>{' '}
          The graph made it obvious what I was missing.&rdquo;
        </blockquote>
        <div className="uk-citation">
          <div className="uk-citation-avatar">PR</div>
          <div>
            <div className="uk-citation-name">Priya Ramanathan</div>
            <div className="uk-citation-meta">ML ENGINEER · FORMERLY QA LEAD · 8 MONTHS</div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section style={{ background: 'var(--ink)', padding: '64px 40px', textAlign: 'center' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 40 }}>
          {[
            { n: '12,400', l: 'ACTIVE LEARNERS' },
            { n: '84%', l: 'LAND ROLES IN 12 MO' },
            { n: '28', l: 'SKILL NODES (ML PATH)' },
            { n: '$147K', l: 'AVG OFFER SALARY' },
          ].map(s => (
            <div key={s.l}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 56, color: 'var(--lime)', lineHeight: 1 }}>{s.n}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.12em', color: '#9C9B8F', marginTop: 8 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ maxWidth: 1240, margin: '0 auto', padding: '96px 40px', textAlign: 'center' }}>
        <div className="uk-eyebrow" style={{ textAlign: 'center' }}>GET STARTED</div>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(40px,6vw,72px)', fontWeight: 400, letterSpacing: '-0.02em', lineHeight: 1.05, margin: '16px auto 24px', maxWidth: '14ch' }}>
          Nothing mapped yet?<br /><em style={{ color: 'var(--ink-2)' }}>Start here.</em>
        </h2>
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: 18, color: 'var(--ink-2)', maxWidth: '48ch', margin: '0 auto 32px' }}>
          Pick a goal role — we&rsquo;ll work backwards from there. Free forever on the starter plan.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/auth?mode=signup" className="uk-btn-primary uk-btn-lg">Map your stack →</Link>
          <Link href="/pricing" className="uk-btn-secondary uk-btn-lg">See pricing</Link>
        </div>
      </section>
    </>
  )
}

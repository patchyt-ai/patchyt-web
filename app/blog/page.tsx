import Link from 'next/link'

const FEATURE = {
  slug: 'attention-is-all-you-need-explained',
  title: '"Attention Is All You Need" — explained for engineers, not researchers',
  dek: 'The 2017 paper that changed everything. We walk through every component — Q/K/V matrices, multi-head attention, positional encoding — with working intuitions rather than notation soup.',
  tag: 'DEEP DIVE · ML-201',
  author: 'Sofia Walsh', authorInit: 'SW', date: 'Apr 18, 2026', readTime: '22 min',
}

const POSTS = [
  { slug: 'rlhf-from-scratch', title: 'RLHF from scratch: what it actually teaches the model', tag: 'ML ENGINEERING', date: 'Apr 12', read: '14 min', author: 'JO' },
  { slug: 'rag-production-checklist', title: 'The RAG production checklist no one gives you', tag: 'MLOPS', date: 'Apr 8', read: '11 min', author: 'PK' },
  { slug: 'career-gap-honest', title: 'Two years out of the loop: an honest account', tag: 'CAREER', date: 'Apr 3', read: '8 min', author: 'DR' },
  { slug: 'evals-not-vibes', title: 'Evals, not vibes: how to actually measure your LLM', tag: 'AI PM', date: 'Mar 28', read: '10 min', author: 'SW' },
  { slug: 'feature-stores-explained', title: 'Feature stores: the piece data engineers keep skipping', tag: 'DATA ENGINEERING', date: 'Mar 22', read: '9 min', author: 'TN' },
  { slug: 'kubernetes-ml-teams', title: 'Kubernetes for ML teams who never used it before', tag: 'DEVOPS', date: 'Mar 17', read: '13 min', author: 'ML' },
]

export default function BlogPage() {
  return (
    <div className="page-wrap">
      <div className="page-head">
        <div className="uk-eyebrow">BLOG</div>
        <h1 className="page-title">The [BRAND]<br /><em>field notes.</em></h1>
        <p className="page-sub">Deep dives, career stories, and node-by-node explainers. Written by practitioners, for practitioners.</p>
      </div>

      <Link href={`/blog/${FEATURE.slug}`} className="blog-feature">
        <div>
          <div className="uk-eyebrow">{FEATURE.tag}</div>
          <h2 className="blog-feature-title">{FEATURE.title}</h2>
          <p className="blog-feature-dek">{FEATURE.dek}</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--ink)', color: 'var(--lime)', fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{FEATURE.authorInit}</div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--ink-2)' }}>{FEATURE.author}</div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>· {FEATURE.date} · {FEATURE.readTime} read</span>
          </div>
        </div>
        <div style={{ background: 'var(--lime-tint)', borderRadius: 8, padding: 40, border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="100%" viewBox="0 0 300 180" fill="none" xmlns="http://www.w3.org/2000/svg">
            {[[60,90],[120,50],[180,90],[240,50],[60,90],[120,130],[180,90]].map(([x,y],i,a) => i < a.length-1 ? <line key={i} x1={x} y1={y} x2={a[i+1][0]} y2={a[i+1][1]} stroke="#0E0F0B" strokeWidth={1.5}/> : null)}
            {[[60,90],[120,50],[180,90],[240,50],[120,130]].map(([x,y],i) => <circle key={i} cx={x} cy={y} r={12} fill={i===2?'#D4FF3F':'#0E0F0B'} stroke="#0E0F0B" strokeWidth={1.5}/>)}
          </svg>
        </div>
      </Link>

      <div className="uk-eyebrow" style={{ marginBottom: 20 }}>RECENT</div>
      <div className="blog-grid">
        {POSTS.map(p => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="blog-card">
            <div className="uk-eyebrow">{p.tag}</div>
            <h3 className="blog-card-title">{p.title}</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 'auto' }}>
              <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--ink)', color: 'var(--lime)', fontFamily: 'var(--font-mono)', fontSize: 9, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{p.author}</div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>{p.date} · {p.read}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

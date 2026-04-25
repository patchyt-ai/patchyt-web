const COACHES = [
  { init: 'DR', name: 'Dana Reyes', title: 'Ex-Google Brain · ML Engineer', price: '$180/hr', sessions: 84, rating: '4.9', tags: ['Fine-tuning', 'Transformers', 'Interview prep'], bio: 'Spent 6 years building production ML at Google. Now helps career-switchers navigate the gap between academic ML and real engineering.' },
  { init: 'ML', name: 'Marcus Lee', title: 'Founding Engineer, 2× exits', price: '$220/hr', sessions: 61, rating: '5.0', tags: ['System design', 'Architecture', 'Founding'], bio: 'Technical co-founder mentor. Specializes in helping senior engineers make the leap to founding — product thinking, hiring, fundraising narrative.' },
  { init: 'PK', name: 'Priya Krishnan', title: 'Staff Engineer · Cohere', price: '$150/hr', sessions: 127, rating: '4.8', tags: ['RAG', 'Embeddings', 'API design'], bio: 'Deep expertise in RAG systems, embedding pipelines, and enterprise LLM deployment. Former bootcamp grad herself.' },
  { init: 'JO', name: 'James Okafor', title: 'MLOps Lead · Stripe', price: '$160/hr', sessions: 93, rating: '4.9', tags: ['MLOps', 'Kubernetes', 'Feature stores'], bio: 'Builds the infrastructure that keeps ML models reliable in production. Helps engineers bridge the dev-to-prod gap.' },
  { init: 'SW', name: 'Sofia Walsh', title: 'AI PM · ex-Meta', price: '$140/hr', sessions: 108, rating: '4.7', tags: ['Product strategy', 'Evals', 'AI roadmap'], bio: 'Ran AI product at Meta for 4 years. Specializes in helping engineers transition to PM roles and PMs understand AI deeply.' },
  { init: 'TN', name: 'Takeshi Nakamura', title: 'Research Scientist · Mistral', price: '$200/hr', sessions: 45, rating: '5.0', tags: ['Research', 'Paper reading', 'Math'], bio: 'Helps practitioners close the math gap. Linear algebra, probability, optimization — from shaky foundations to confident application.' },
]

export default function CoachesPage() {
  return (
    <div className="page-wrap">
      <div className="page-head">
        <div className="uk-eyebrow">COACHES</div>
        <h1 className="page-title">Learn from people<br /><em>who&rsquo;ve done it.</em></h1>
        <p className="page-sub">Every coach has been where you are. Matched by node overlap with your current path.</p>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 32 }}>
        {['All', 'ML Engineering', 'MLOps', 'Product', 'Founding', 'Research'].map(f => (
          <button key={f} className={`chip${f === 'All' ? ' active' : ''}`}>{f}</button>
        ))}
      </div>

      <div className="coaches-grid">
        {COACHES.map(c => (
          <div key={c.name} className="coach-card">
            <div className="coach-head">
              <div className="coach-avatar">{c.init}</div>
              <div>
                <div className="coach-name">{c.name}</div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--ink-2)' }}>{c.title}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)', marginTop: 4, letterSpacing: '0.06em' }}>{c.sessions} SESSIONS · ★ {c.rating}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="coach-price">{c.price}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.1em' }}>PER SESSION</div>
              </div>
            </div>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: 1.5, color: 'var(--ink-2)', margin: 0 }}>{c.bio}</p>
            <div className="coach-tags">
              {c.tags.map(t => <span key={t} className="coach-tag">{t}</span>)}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="uk-btn-primary" style={{ flex: 1, justifyContent: 'center' }}>Book intro session →</button>
              <button className="uk-btn-secondary">View profile</button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 64, padding: 40, background: 'var(--paper-2)', border: '1px solid var(--ink)', borderRadius: 10 }}>
        <div className="uk-eyebrow" style={{ marginBottom: 8 }}>ARE YOU A PRACTITIONER?</div>
        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 32, fontWeight: 400, margin: '0 0 12px' }}>Apply to coach on [BRAND]</h3>
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: 16, color: 'var(--ink-2)', maxWidth: '52ch', margin: '0 0 20px' }}>
          We work with engineers, researchers, and founders who&rsquo;ve navigated the AI-era transition and want to help others do the same.
        </p>
        <button className="uk-btn-secondary">Apply to coach →</button>
      </div>
    </div>
  )
}

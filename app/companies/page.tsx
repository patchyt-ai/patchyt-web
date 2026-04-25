import Link from 'next/link'

const COMPANIES = [
  { logo: 'AN', name: 'Anthropic', fit: 91, focus: 'Constitutional AI, RLHF, safety research. Building Claude. Frontier model lab with strong interpretability team.', tags: ['AI Safety', 'LLMs', 'Research'], open: 24 },
  { logo: 'OA', name: 'OpenAI', fit: 78, focus: 'GPT family, Sora, API platform. Large-scale pre-training, post-training, alignment research. Fast-moving.', tags: ['LLMs', 'Multimodal', 'Platform'], open: 41 },
  { logo: 'HF', name: 'Hugging Face', fit: 88, focus: 'Open-source ML ecosystem. Transformers, Diffusers, Hub, Spaces. Remote-first, community-driven.', tags: ['Open Source', 'Tooling', 'Remote'], open: 18 },
  { logo: 'MI', name: 'Mistral AI', fit: 85, focus: 'Efficient open-weight models. European AI lab, strong inference optimization focus.', tags: ['Open Weights', 'Efficiency', 'European'], open: 12 },
  { logo: 'CO', name: 'Cohere', fit: 82, focus: 'Enterprise LLM deployment — RAG, embeddings, fine-tuning pipelines. B2B focus.', tags: ['Enterprise', 'RAG', 'APIs'], open: 29 },
  { logo: 'SC', name: 'Scale AI', fit: 74, focus: 'Data labeling, RLHF pipelines, enterprise data infra. Critical infrastructure for AI training.', tags: ['Data', 'RLHF', 'Enterprise'], open: 53 },
  { logo: 'WB', name: 'Weights & Biases', fit: 86, focus: 'ML experiment tracking, model registry, LLM monitoring. The observability layer for AI.', tags: ['Tooling', 'MLOps', 'DevTools'], open: 16 },
  { logo: 'TA', name: 'Together AI', fit: 79, focus: 'Open-source model inference, fine-tuning APIs. Making open models as easy as closed ones.', tags: ['Inference', 'Open Source', 'APIs'], open: 9 },
]

export default function CompaniesPage() {
  return (
    <div className="page-wrap">
      <div className="page-head">
        <div className="uk-eyebrow">COMPANIES</div>
        <h1 className="page-title">Where you&rsquo;re<br /><em>most likely to land.</em></h1>
        <p className="page-sub">Companies ranked by fit score based on your current skill graph. Updated weekly from live job data.</p>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 32 }}>
        {['All', 'Research Lab', 'Platform', 'Enterprise', 'Open Source'].map(f => (
          <button key={f} className={`chip${f === 'All' ? ' active' : ''}`}>{f}</button>
        ))}
      </div>

      <div className="companies-grid">
        {COMPANIES.map(c => (
          <Link key={c.name} href="/auth?mode=signup" className="company-card">
            <div className="company-head">
              <div className="company-logo">{c.logo}</div>
              <div>
                <div className="company-name">{c.name}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.08em', color: 'var(--ink-3)', textTransform: 'uppercase', marginTop: 4 }}>{c.open} OPEN ROLES</div>
              </div>
              <div className="company-fit">
                <div className="company-fit-num">{c.fit}%</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.08em', color: 'var(--ink-3)', textTransform: 'uppercase' }}>FIT</div>
              </div>
            </div>
            <p className="company-focus">{c.focus}</p>
            <div className="company-foot">
              <div style={{ display: 'flex', gap: 6 }}>
                {c.tags.map(t => <span key={t} className="job-tag">{t}</span>)}
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--ink)' }}>View profile →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

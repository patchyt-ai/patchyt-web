'use client'
import { useState } from 'react'

const JOBS = [
  { co: 'Anthropic', logo: 'AN', role: 'ML Engineer, Fine-tuning', tags: ['PyTorch', 'RLHF', 'Remote'], salary: '$200–260K', match: 91 },
  { co: 'OpenAI', logo: 'OA', role: 'Research Engineer', tags: ['Python', 'CUDA', 'On-site SF'], salary: '$220–300K', match: 78 },
  { co: 'Mistral AI', logo: 'MI', role: 'Infra Engineer, Model Serving', tags: ['Kubernetes', 'Triton', 'Remote'], salary: '€120–160K', match: 85 },
  { co: 'Hugging Face', logo: 'HF', role: 'ML Developer Advocate', tags: ['Transformers', 'Python', 'Remote'], salary: '$130–160K', match: 88 },
  { co: 'Cohere', logo: 'CO', role: 'Full-Stack Engineer', tags: ['TypeScript', 'React', 'Remote'], salary: '$140–180K', match: 82 },
  { co: 'Scale AI', logo: 'SC', role: 'Data Infrastructure Engineer', tags: ['Spark', 'dbt', 'Hybrid NYC'], salary: '$160–210K', match: 74 },
  { co: 'Together AI', logo: 'TA', role: 'DevOps / MLOps Engineer', tags: ['K8s', 'Ray', 'Remote'], salary: '$150–190K', match: 79 },
  { co: 'Weights & Biases', logo: 'WB', role: 'Product Engineer', tags: ['React', 'Python', 'Remote'], salary: '$130–170K', match: 86 },
]

export default function JobsPage() {
  const [query, setQuery] = useState('')
  const filtered = JOBS.filter(j =>
    !query || j.role.toLowerCase().includes(query.toLowerCase()) || j.co.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="page-wrap">
      <div className="page-head">
        <div className="uk-eyebrow">JOB BOARD</div>
        <h1 className="page-title">Jobs that match<br /><em>your graph.</em></h1>
        <p className="page-sub">Every listing mapped to skill nodes. See your fit score before you apply.</p>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        <div className="jobs-search" style={{ maxWidth: 400 }}>
          <svg width={16} height={16} fill="none" stroke="var(--ink-3)" strokeWidth={2} viewBox="0 0 24 24"><circle cx={11} cy={11} r={8}/><path d="m21 21-4.35-4.35"/></svg>
          <input placeholder="Role or company…" value={query} onChange={e => setQuery(e.target.value)} />
        </div>
        {['ML Engineer', 'Remote', 'Series B+', '$150K+'].map(f => (
          <button key={f} className="chip">{f}</button>
        ))}
      </div>

      <div className="jobs-list">
        {filtered.map((j, i) => (
          <a key={i} href="#" className="job-row" onClick={e => e.preventDefault()}>
            <div className="job-logo">{j.logo}</div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.08em', color: 'var(--ink-3)', textTransform: 'uppercase', marginBottom: 4 }}>{j.co}</div>
              <div className="job-role">{j.role}</div>
              <div className="job-tags">{j.tags.map(t => <span key={t} className="job-tag">{t}</span>)}</div>
            </div>
            <div className="job-right">
              <div className="job-comp">{j.salary}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.08em', color: 'var(--ink-3)', textAlign: 'right' }}>SALARY EST.</div>
            </div>
            <div className="job-match">
              <div className="job-match-pct">{j.match}%</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.08em', color: 'var(--ink-3)', textTransform: 'uppercase', marginTop: 2 }}>FIT</div>
            </div>
          </a>
        ))}
      </div>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)', marginTop: 16 }}>FIT SCORES REQUIRE A FREE ACCOUNT · BASED ON YOUR SKILL GRAPH PROGRESS</p>
    </div>
  )
}

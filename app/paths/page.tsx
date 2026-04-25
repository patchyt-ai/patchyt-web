'use client'
import { useState } from 'react'
import Link from 'next/link'

const PATHS = [
  { id: 'ML-ENG', cat: 'AI/ML', title: 'ML Engineer', blurb: 'From linear algebra to production LLM systems. Transformers, fine-tuning, evals, agentic workflows, model deployment.', weeks: 24, nodes: 28, level: 'INTERMEDIATE', demand: 'high' },
  { id: 'FS-DEV', cat: 'Engineering', title: 'Full-Stack Dev', blurb: 'Modern TypeScript stack — React, Next.js, edge infra, database design, API patterns, AI-augmented dev workflows.', weeks: 18, nodes: 22, level: 'BEGINNER–MID', demand: 'high' },
  { id: 'DEVOPS', cat: 'Engineering', title: 'DevOps / MLOps', blurb: 'Kubernetes, CI/CD, model serving, observability, feature stores. The infra layer for AI systems.', weeks: 16, nodes: 19, level: 'INTERMEDIATE', demand: 'high' },
  { id: 'DATA-E', cat: 'Engineering', title: 'Data Engineer', blurb: 'Spark, dbt, Airflow, streaming, data lakehouse architecture. Building the pipeline layer modern ML depends on.', weeks: 14, nodes: 17, level: 'INTERMEDIATE', demand: 'med' },
  { id: 'AI-PM', cat: 'Product', title: 'AI Product Manager', blurb: 'Evals, red-teaming, roadmap prioritization, working with model teams, AI safety basics. The PM role has fundamentally changed.', weeks: 12, nodes: 15, level: 'BEGINNER', demand: 'high' },
  { id: 'FOUND', cat: 'Founding', title: 'Founder / Builder', blurb: 'Technical co-founder curriculum — MVP architecture, AI integration, LLM API usage, fundraising narrative, early hiring.', weeks: 20, nodes: 24, level: 'ADVANCED', demand: 'med' },
  { id: 'SEC-ENG', cat: 'Engineering', title: 'Security Engineer', blurb: 'AI security, threat modeling, LLM red-teaming, pen testing modern stacks. Security is not optional.', weeks: 14, nodes: 16, level: 'INTERMEDIATE', demand: 'med' },
  { id: 'AI-RES', cat: 'AI/ML', title: 'AI Researcher', blurb: 'Math-heavy path: linear algebra, probability, optimization, NLP fundamentals, paper-reading workflows, replication projects.', weeks: 32, nodes: 36, level: 'ADVANCED', demand: 'med' },
  { id: 'DES-ENG', cat: 'Product', title: 'Design Engineer', blurb: 'UI engineering, design systems, accessibility, AI-assisted design, component architecture. Where design meets code.', weeks: 16, nodes: 20, level: 'BEGINNER–MID', demand: 'med' },
]

const CATS = ['All', 'AI/ML', 'Engineering', 'Product', 'Founding']

export default function PathsPage() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? PATHS : PATHS.filter(p => p.cat === active)

  return (
    <div className="page-wrap">
      <div className="page-head">
        <div className="uk-eyebrow">LEARNING PATHS</div>
        <h1 className="page-title">Every path.<br /><em>Sequenced for you.</em></h1>
        <p className="page-sub">Pick a destination role. We&rsquo;ll show you exactly which nodes to traverse and in what order.</p>
      </div>

      <div className="filter-row">
        {CATS.map(c => (
          <button key={c} className={`chip${active === c ? ' active' : ''}`} onClick={() => setActive(c)}>{c}</button>
        ))}
      </div>

      <div className="library-grid">
        {filtered.map(p => (
          <Link key={p.id} href={`/auth?mode=signup`} className="uk-path-card">
            <div className="uk-path-head">
              <span className="uk-mono-label">{p.id}</span>
              <span className={`library-demand ${p.demand}`}>{p.demand === 'high' ? 'HIGH DEMAND' : 'GROWING'}</span>
            </div>
            <h3 className="uk-path-title">{p.title}</h3>
            <p className="uk-path-blurb">{p.blurb}</p>
            <div className="uk-path-foot">
              <span>{p.weeks} WK · {p.nodes} NODES · {p.level}</span>
              <span className="uk-arrow">→</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

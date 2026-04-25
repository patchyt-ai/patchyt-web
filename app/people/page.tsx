const PEOPLE = [
  { init: 'AK', name: 'Andrej Karpathy', role: 'Ex-OpenAI, Tesla AI', topic: 'Neural nets from scratch — the teacher who makes it click.', nodes: ['ML-101','ML-201','ML-301'] },
  { init: 'SW', name: 'Swyx', role: 'AI Engineer, Smol AI', topic: 'The AI engineer stack — what to learn, what to skip, what ships.', nodes: ['FS-201','AI-PM-101','FOUND-102'] },
  { init: 'JH', name: 'Jeremy Howard', role: 'fast.ai', topic: 'Top-down deep learning. Practical before theoretical.', nodes: ['ML-101','ML-102','ML-103'] },
  { init: 'LM', name: 'Lilian Weng', role: 'OpenAI Research', topic: 'The blog post canon. Attention, RLHF, agents — all explained rigorously.', nodes: ['ML-201','ML-202','ML-203'] },
  { init: 'SA', name: 'Simon Willison', role: 'LLM Tools, Datasette', topic: 'Local models, prompt injection, building with LLMs responsibly.', nodes: ['FS-201','SEC-101','AI-PM-201'] },
  { init: 'HT', name: 'Harrison Chase', role: 'LangChain CEO', topic: 'Agentic systems, RAG pipelines, production LLM patterns.', nodes: ['ML-201','ML-301','DEVOPS-201'] },
  { init: 'YL', name: 'Yann LeCun', role: 'Meta AI Chief Scientist', topic: 'Architecture debates, the limits of current LLMs, world models.', nodes: ['ML-101','ML-201','AI-RES-101'] },
  { init: 'EM', name: 'Emad Mostaque', role: 'Stability AI founder', topic: 'Open source AI ecosystem, model governance, compute access.', nodes: ['ML-301','FOUND-101','SEC-201'] },
  { init: 'RS', name: 'Rohan Sahai', role: 'Replit AI Lead', topic: 'AI-native development, code generation, dev tool product thinking.', nodes: ['FS-101','AI-PM-101','FOUND-202'] },
  { init: 'KA', name: 'Karim Ayad', role: 'Cohere Research', topic: 'RAG, embeddings, enterprise LLM deployment at scale.', nodes: ['ML-201','DATA-201','CO-101'] },
]

export default function PeoplePage() {
  return (
    <div className="page-wrap">
      <div className="page-head">
        <div className="uk-eyebrow">PEOPLE</div>
        <h1 className="page-title">Follow the<br /><em>practitioners.</em></h1>
        <p className="page-sub">Researchers, engineers, and builders whose work maps directly to skills on the graph. Curated by node relevance.</p>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 32 }}>
        {['All', 'Researchers', 'Engineers', 'Founders', 'Educators'].map(f => (
          <button key={f} className={`chip${f === 'All' ? ' active' : ''}`}>{f}</button>
        ))}
      </div>

      <div className="people-grid">
        {PEOPLE.map(p => (
          <a key={p.name} href="#" className="person-card" onClick={e => e.preventDefault()}>
            <div className="person-avatar">{p.init}</div>
            <div>
              <div className="person-name">{p.name}</div>
              <div className="person-role">{p.role}</div>
              <p className="person-topic">&ldquo;{p.topic}&rdquo;</p>
              <div style={{ display: 'flex', gap: 4, marginTop: 8, flexWrap: 'wrap' }}>
                {p.nodes.map(n => <span key={n} style={{ fontFamily: 'var(--font-mono)', fontSize: 10, padding: '2px 6px', background: 'var(--lime-tint)', border: '1px solid var(--border)', borderRadius: 4, color: 'var(--ink)' }}>{n}</span>)}
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}

import Link from 'next/link'

export default function AboutPage() {
  return (
    <div className="page-wrap">
      <div style={{ maxWidth: 780 }}>
        <div className="uk-eyebrow">ABOUT</div>
        <h1 className="about-title">We built this<br /><em>for ourselves first.</em></h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 80, marginTop: 64, alignItems: 'start' }}>
        <div className="about-body">
          <p className="about-lede">
            The tech industry moved faster than any of us expected. AI didn&rsquo;t just add a feature — it restructured the entire skill graph.
            A lot of smart, motivated developers woke up in 2024 and realized their training was suddenly incomplete.
          </p>
          <p>
            We were those developers. CS degrees from the early 2010s. Bootcamp grads who learned JavaScript before transformers existed.
            Senior engineers who&rsquo;d been heads-down in product and missed the LLM wave. The gap was real, but the resources to close it were scattered, contradictory, and often padded for revenue rather than clarity.
          </p>
          <p>
            So we built [BRAND]: a skill graph for the modern stack, not an enrollment funnel.
            The graph maps what you actually need to know — the nodes, the dependencies, the sequence. Then we plug in the best resource for each node,
            whether that&rsquo;s a $12 Udemy course, a free YouTube playlist, or a 2017 paper that everyone in the industry has read except you.
          </p>

          <h3 className="about-h3">What we believe</h3>
          <ol style={{ paddingLeft: 22, margin: '0 0 24px' }}>
            <li style={{ fontSize: 17, lineHeight: 1.6, marginBottom: 12 }}>
              <strong>Sequence matters more than content.</strong> The problem isn&rsquo;t that good resources don&rsquo;t exist. It&rsquo;s that nobody tells you which order to do them in.
            </li>
            <li style={{ fontSize: 17, lineHeight: 1.6, marginBottom: 12 }}>
              <strong>You&rsquo;re not behind.</strong> You&rsquo;re at a specific point in a graph with a specific set of edges not yet traversed. That&rsquo;s just a state, not a verdict.
            </li>
            <li style={{ fontSize: 17, lineHeight: 1.6, marginBottom: 12 }}>
              <strong>Outcomes, not hours.</strong> We connect every node to real jobs, real companies, real people. Learning that isn&rsquo;t tethered to outcomes is just expensive entertainment.
            </li>
            <li style={{ fontSize: 17, lineHeight: 1.6 }}>
              <strong>AI tools should accelerate the learning, not replace it.</strong> The chat overlay exists to tutor, quiz, and clarify — not to let you skip the hard parts.
            </li>
          </ol>

          <h3 className="about-h3">The team</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24, margin: '24px 0 48px' }}>
            {[
              { init: 'AR', name: 'Anika Reeves', role: 'Co-founder / CEO', bio: 'Former ML engineer at two YC companies. CS degree, 2012. Felt the gap acutely. Built the first version of the skill graph in a Notion doc.' },
              { init: 'JT', name: 'James Tran', role: 'Co-founder / CTO', bio: 'Previously infra lead at a mid-size AI startup. Built the graph engine and resource-curation pipeline. Hates padded courses.' },
              { init: 'SM', name: 'Sofia Martínez', role: 'Head of Curriculum', bio: 'Former bootcamp instructor and curriculum designer. Responsible for the node taxonomy, learning sequencing, and keeping the resource quality bar high.' },
            ].map(p => (
              <div key={p.name} style={{ display: 'grid', gridTemplateColumns: '64px 1fr', gap: 18 }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--ink)', color: 'var(--lime)', fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{p.init}</div>
                <div>
                  <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 17 }}>{p.name}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.08em', color: 'var(--ink-3)', textTransform: 'uppercase', marginBottom: 6 }}>{p.role}</div>
                  <p style={{ fontSize: 15, color: 'var(--ink-2)', margin: 0 }}>{p.bio}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="about-cta">
            <h3 className="about-h3" style={{ margin: '0 0 8px' }}>Work with us</h3>
            <p style={{ fontSize: 16, color: 'var(--ink-2)', marginBottom: 16 }}>
              We&rsquo;re a small team building in public. If you&rsquo;re a curriculum designer, ML educator, or infra engineer who thinks about learning — let&rsquo;s talk.
            </p>
            <a href="mailto:jobs@brand.ai" className="uk-btn-secondary">See open roles →</a>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, position: 'sticky', top: 100, alignSelf: 'start' }}>
          <div style={{ background: 'var(--paper-2)', border: '1px solid var(--border)', borderRadius: 10, padding: 24 }}>
            <div className="uk-eyebrow" style={{ marginBottom: 12 }}>BY THE NUMBERS</div>
            {[
              { n: '12,400+', l: 'Active learners' },
              { n: '84%', l: 'Land a role within 12 months' },
              { n: '6', l: 'Learning paths' },
              { n: '120+', l: 'Skill nodes mapped' },
              { n: '2,400+', l: 'Curated resources' },
            ].map(s => (
              <div key={s.l} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px dashed var(--border)' }}>
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: 22 }}>{s.n}</span>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--ink-2)' }}>{s.l}</span>
              </div>
            ))}
          </div>
          <div style={{ background: 'var(--ink)', borderRadius: 10, padding: 24 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', color: '#9C9B8F', textTransform: 'uppercase', marginBottom: 12 }}>PRESS & MEDIA</div>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--ink-inv-2)', margin: '0 0 16px' }}>For interviews, data inquiries, or partnership discussions.</p>
            <a href="mailto:press@brand.ai" style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--lime)', textDecoration: 'none', letterSpacing: '0.06em' }}>press@brand.ai →</a>
          </div>
        </div>
      </div>
    </div>
  )
}

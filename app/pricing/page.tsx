import Link from 'next/link'

const PLANS = [
  {
    id: 'free', name: 'Starter', price: '0', per: '/mo', blurb: 'Map your stack, explore the graph, and pick a path. No card required.',
    features: ['Full skill graph (read-only)', 'Up to 2 active learning paths', '3 saved resources', 'Community access', 'Basic job board'],
    cta: 'Start free', featured: false,
  },
  {
    id: 'pro', name: 'Pro', price: '29', per: '/mo', blurb: 'For serious learners. Unlimited paths, AI coaching, resume generator, full job board.',
    badge: 'MOST POPULAR',
    features: ['Everything in Starter', 'Unlimited learning paths', 'AI chat overlay (all models)', 'Resume generator', 'Full job board + match scores', 'Company profiles + fit analysis', 'Coach directory access', 'Progress analytics'],
    cta: 'Start Pro', featured: true,
  },
  {
    id: 'teams', name: 'Teams', price: '79', per: '/mo per seat', blurb: 'For companies reskilling their engineering teams or bootcamps running cohorts.',
    features: ['Everything in Pro', 'Team dashboard', 'Custom path builder', 'Cohort tracking & analytics', 'Dedicated coach sessions (2/mo)', 'Priority support', 'SSO / SAML'],
    cta: 'Talk to us', featured: false,
  },
]

const FAQS = [
  { q: 'Can I switch plans?', a: 'Yes — upgrade or downgrade any time. Prorated billing applies immediately.' },
  { q: 'Is there a student discount?', a: 'Yes. Email us with a .edu address for 50% off Pro, indefinitely.' },
  { q: 'What counts as a "seat" on Teams?', a: 'One seat = one active learner account. Admins don\'t count.' },
  { q: 'Do you offer refunds?', a: 'Yes — 30-day no-questions-asked refund on Pro. Teams billed monthly have no lock-in.' },
  { q: 'What AI models are in the chat overlay?', a: 'Claude Sonnet 4.5, GPT-5, Gemini 2.0 Pro, Llama 4 70B, Mistral Large, and Local (Ollama).' },
  { q: 'Is my learning data private?', a: 'Your path, progress, and resume are never sold or used to train external models.' },
]

export default function PricingPage() {
  return (
    <div className="page-wrap">
      <div className="page-head">
        <div className="uk-eyebrow">PRICING</div>
        <h1 className="page-title">Simple. No tricks.</h1>
        <p className="page-sub">Start free, upgrade when the job offer lands. Or before — we won&rsquo;t judge.</p>
      </div>

      <div className="pricing-grid">
        {PLANS.map(p => (
          <div key={p.id} className={`pricing-card${p.featured ? ' featured' : ''}`}>
            {p.badge && <div className="pricing-badge">{p.badge}</div>}
            <div className="uk-eyebrow">{p.name}</div>
            <div className="pricing-price">
              <span className="pricing-num">${p.price}</span>
              <span className="pricing-per">{p.per}</span>
            </div>
            <p className="pricing-blurb">{p.blurb}</p>
            <ul className="pricing-features">
              {p.features.map(f => (
                <li key={f}><span className="pricing-check">✓</span>{f}</li>
              ))}
            </ul>
            <Link
              href={p.id === 'teams' ? '/about#contact' : '/auth?mode=signup'}
              className={p.featured ? 'uk-btn-primary' : 'uk-btn-secondary'}
              style={{ justifyContent: 'center', ...(p.featured ? { background: 'var(--lime)', color: 'var(--ink)', borderColor: 'var(--lime)' } : {}) }}
            >
              {p.cta} →
            </Link>
          </div>
        ))}
      </div>

      <div className="pricing-faq">
        <div className="uk-eyebrow">FAQ</div>
        <div className="pricing-faq-grid">
          {FAQS.map(f => (
            <div key={f.q}>
              <h4 className="faq-q">{f.q}</h4>
              <p className="faq-a">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

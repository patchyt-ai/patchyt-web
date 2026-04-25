'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function AuthPage() {
  const [mode, setMode] = useState<'signup' | 'login'>('signup')

  return (
    <div className="auth-grid">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
        <div className="auth-panel">
          <Link href="/" style={{ fontFamily: 'var(--font-serif)', fontSize: 20, color: 'var(--ink)', textDecoration: 'none' }}>
            [BRAND]<em style={{ fontStyle: 'italic', color: 'var(--ink-2)' }}>.ai</em>
          </Link>

          <h1 className="auth-title">
            {mode === 'signup' ? <>Map your stack.<br /><em>Start today.</em></> : <>Welcome<br /><em>back.</em></>}
          </h1>

          <button className="auth-oauth">
            <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'var(--ink)', color: 'var(--lime)', fontFamily: 'var(--font-mono)', fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>G</div>
            Continue with Google
          </button>
          <button className="auth-oauth">
            <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#1877F2', color: '#fff', fontFamily: 'var(--font-mono)', fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>GH</div>
            Continue with GitHub
          </button>

          <div className="auth-sep">OR</div>

          <div className="auth-field">
            <label>Email</label>
            <input type="email" placeholder="you@example.com" />
          </div>
          <div className="auth-field">
            <label>Password</label>
            <input type="password" placeholder="••••••••" />
          </div>
          {mode === 'signup' && (
            <div className="auth-field">
              <label>Goal role</label>
              <select style={{ padding: '12px 14px', border: '1px solid var(--border-strong)', borderRadius: 8, fontFamily: 'var(--font-sans)', fontSize: 15, background: 'var(--card)', color: 'var(--ink)', outline: 'none' }}>
                <option value="">Select your target role…</option>
                <option>ML Engineer</option>
                <option>Full-Stack Dev</option>
                <option>DevOps / MLOps</option>
                <option>Data Engineer</option>
                <option>AI Product Manager</option>
                <option>Founder / Builder</option>
              </select>
            </div>
          )}

          <button className="uk-btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 8, padding: '14px 24px', fontSize: 15 }}>
            {mode === 'signup' ? 'Create free account →' : 'Sign in →'}
          </button>

          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--ink-2)', textAlign: 'center', marginTop: 16 }}>
            {mode === 'signup' ? (
              <>Already have an account? <button onClick={() => setMode('login')} style={{ background: 'none', border: 'none', color: 'var(--ink)', fontWeight: 600, cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: 14 }}>Sign in</button></>
            ) : (
              <>No account? <button onClick={() => setMode('signup')} style={{ background: 'none', border: 'none', color: 'var(--ink)', fontWeight: 600, cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: 14 }}>Sign up free</button></>
            )}
          </p>
          {mode === 'signup' && <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-3)', textAlign: 'center', letterSpacing: '0.06em', marginTop: 4 }}>FREE FOREVER ON STARTER · NO CARD REQUIRED</p>}
        </div>
      </div>

      <div className="auth-aside">
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', color: '#9C9B8F', textTransform: 'uppercase', marginBottom: 12 }}>WHAT YOU GET</div>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 'clamp(28px,4vw,40px)', lineHeight: 1.1, letterSpacing: '-0.02em', color: 'var(--paper)', margin: '0 0 20px' }}>
          Close the gap. Map the path. Land the role.
        </h2>
        <ul className="auth-aside-list">
          {[
            'Visual skill graph for 6 career paths — see exactly where you are and what unlocks next',
            'AI-curated resources: best courses, papers, and projects for each node',
            'Live job board with skill-match scores against your actual graph progress',
            'Multi-model AI chat for tutoring, quizzing, and code review',
            'Resume generator that pulls from your skill graph automatically',
          ].map(item => (
            <li key={item}><span className="auth-tick">✓</span>{item}</li>
          ))}
        </ul>
        <blockquote className="auth-quote">
          &ldquo;Eight months in, I had an ML offer at 2× my previous salary. The graph made it obvious what I was missing.&rdquo;
          <cite>PRIYA RAMANATHAN · ML ENGINEER · 8 MONTHS ON [BRAND]</cite>
        </blockquote>
      </div>
    </div>
  )
}

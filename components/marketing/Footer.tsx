import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="uk-footer">
      <div className="uk-footer-top">
        <div>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: 'var(--lime)' }}>[BRAND]<em style={{ fontStyle: 'italic', color: '#9C9B8F' }}>.ai</em></div>
          <p className="uk-footer-tagline">Close the gap between where you are and where AI is taking the industry.</p>
        </div>
        <div className="uk-footer-cols">
          <div>
            <h5>Learn</h5>
            <Link href="/paths">Learning paths</Link>
            <Link href="/#graph">Skill graph</Link>
            <Link href="/resources">Resources</Link>
            <Link href="/blog">Blog</Link>
          </div>
          <div>
            <h5>Career</h5>
            <Link href="/jobs">Job board</Link>
            <Link href="/companies">Companies</Link>
            <Link href="/people">People</Link>
            <Link href="/coaches">Coaches</Link>
          </div>
          <div>
            <h5>Product</h5>
            <Link href="/pricing">Pricing</Link>
            <Link href="/about">About</Link>
            <Link href="/auth">Sign up</Link>
            <a href="mailto:hello@brand.ai">Contact</a>
          </div>
        </div>
      </div>
      <div className="uk-footer-bot">
        <span>© 2026 [BRAND] Inc. All rights reserved.</span>
        <span>Privacy · Terms · Status</span>
      </div>
    </footer>
  )
}

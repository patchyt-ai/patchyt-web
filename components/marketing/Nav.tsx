'use client'
import Link from 'next/link'

export default function Nav() {
  return (
    <nav className="uk-nav">
      <Link href="/" className="uk-nav-brand">
        [BRAND]<em>.ai</em>
      </Link>
      <div className="uk-nav-links">
        <Link href="/paths">Paths</Link>
        <Link href="/jobs">Jobs</Link>
        <Link href="/companies">Companies</Link>
        <Link href="/pricing">Pricing</Link>
        <Link href="/blog">Blog</Link>
      </div>
      <div className="uk-nav-cta">
        <Link href="/auth" className="uk-btn-ghost">Sign in</Link>
        <Link href="/auth?mode=signup" className="uk-btn-primary">Map your stack →</Link>
      </div>
    </nav>
  )
}

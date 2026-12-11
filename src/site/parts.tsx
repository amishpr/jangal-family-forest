import { BRAND } from '../brand'
import { Wordmark } from '../ui/Wordmark'
import { Moon, Sun } from '../ui/icons'
import { link } from './links'

// Pieces shared by the public pages: the header and the footer

/** The public pages' links, and which one is open */
function PageLinks({ current }: { current?: 'about' | 'privacy' }) {
  return (
    <>
      <a href={link('about/')} aria-current={current === 'about' ? 'page' : undefined}>
        About
      </a>
      <a href={link('privacy/')} aria-current={current === 'privacy' ? 'page' : undefined}>
        Privacy
      </a>
    </>
  )
}

export function SiteHeader({ current }: { current?: 'about' | 'privacy' }) {
  return (
    <header className="site-head">
      <a className="brandlink" href={link()} aria-label={BRAND.full}>
        <Wordmark />
        <span className="sub">- {BRAND.sub}</span>
      </a>
      <div className="head-actions">
        <nav className="head-nav" aria-label="Pages">
          <PageLinks current={current} />
        </nav>
        {/* Wired up by the inline script in the page's head. The icon shows the theme it switches to. */}
        <button type="button" className="theme-toggle" aria-label="Dark theme" aria-pressed="false" title="Light or dark">
          <Moon className="to-dark" />
          <Sun className="to-light" />
        </button>
        <a className="chunky" href={link()}>
          Open the app
        </a>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="site-foot">
      <p className="foot-brand">
        <Wordmark /> <span className="sub">- {BRAND.sub}</span>
      </p>
      <p className="foot-about">
        <span lang="gu">જંગલ</span> (Jangal) is Gujarati and Hindi for forest.
      </p>
      <nav aria-label="More">
        <a href={link()}>Open the app</a>
        <PageLinks />
        {BRAND.repoUrl && <a href={BRAND.repoUrl}>GitHub</a>}
      </nav>
    </footer>
  )
}

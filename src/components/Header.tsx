import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

/** Logo and menu. On small screens the menu opens from a burger button. */
export function Header() {
  const { key, pathname } = useLocation()
  // Remembers where the menu was opened, so going to any page closes it.
  const [openedAt, setOpenedAt] = useState<string | null>(null)
  const open = openedAt === key
  const header = useRef<HTMLElement>(null)
  const burger = useRef<HTMLButtonElement>(null)

  // Home has the big logo on its photo, so the small one waits until that has scrolled away.
  const isHome = pathname === '/'
  const [pastHero, setPastHero] = useState(false)
  useEffect(() => {
    if (!isHome) return
    const check = () => {
      const logo = document.getElementById('hero-logo')
      setPastHero(!!logo && logo.getBoundingClientRect().bottom <= 64)
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [isHome])

  // Escape, or a tap or tab outside the header, closes the menu.
  useEffect(() => {
    if (!open) return
    const closeOutside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpenedAt(null)
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpenedAt(null)
      burger.current?.focus()
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  return (
    <header className="header" ref={header}>
      <div className={isHome ? 'wrap wrap--wide header-bar' : 'wrap header-bar'}>
        <Link
          to="/"
          className={isHome && !pastHero ? 'header-logo header-logo--hidden' : 'header-logo'}
          aria-label="Jumpy Whale Design home"
        >
          <img src="/logo/jwd_turq.svg" alt="" />
        </Link>
        <button
          ref={burger}
          type="button"
          className="burger"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpenedAt(open ? null : key)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav id="main-menu" className={open ? 'nav nav--open' : 'nav'} aria-label="Main">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/liveries">Liveries</NavLink>
          <a href="https://www.jumpywhale.com">Jumpy Whale</a>
        </nav>
      </div>
    </header>
  )
}

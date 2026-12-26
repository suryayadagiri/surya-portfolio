import { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { IconClose, IconMenu, IconMoon, IconSearch, IconSun } from './Icons';

export default function Header({ theme, onToggleTheme, activeSection, onOpenPalette }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const navRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      setScrolled(y > 12);
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e) => {
      if (
        navRef.current &&
        !navRef.current.contains(e.target) &&
        toggleRef.current &&
        !toggleRef.current.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [menuOpen]);

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`} id="top">
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label={`${PROFILE.firstName} ${PROFILE.lastName} home`}>
          <span className="brand-mark" aria-hidden="true">
            {PROFILE.initials}
          </span>
          <span className="brand-text">{PROFILE.firstName}</span>
        </a>

        <nav
          ref={navRef}
          className={`site-nav${menuOpen ? ' open' : ''}`}
          id="site-nav"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? 'active' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="cmd-trigger"
            onClick={onOpenPalette}
            aria-label="Open quick command palette"
            title="Quick jump (Ctrl+K)"
          >
            <IconSearch size={14} />
            <span className="cmd-text">Quick jump</span>
            <kbd className="cmd-kbd">Ctrl K</kbd>
          </button>

          <button
            className="icon-btn"
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <IconSun /> : <IconMoon />}
          </button>

          <button
            ref={toggleRef}
            className="icon-btn menu-toggle"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>

      <div
        className="scroll-progress"
        style={{ width: `${progress.toFixed(2)}%` }}
        aria-hidden="true"
      />
    </header>
  );
}

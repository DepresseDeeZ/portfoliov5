import { useEffect, useRef, useState } from 'react';
import { PROFILE, UI_COPY } from '../data/portfolio.js';
import { useBerlinTime } from '../hooks/useBerlinTime.js';

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" />
    </svg>
  );
}

function BurgerIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </svg>
  );
}

export function Header({ activeSection, darkHeader, theme, onToggleTheme, lang, onChangeLang }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const berlinTime = useBerlinTime();
  const menuBtnRef = useRef(null);
  const firstDrawerLinkRef = useRef(null);
  const copy = UI_COPY[lang];

  useEffect(() => {
    if (!menuOpen) return;
    firstDrawerLinkRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const effectiveDarkHeader = theme === 'dark' || darkHeader;

  return (
    <>
      <header className={`site-header ${effectiveDarkHeader ? 'site-header--dark' : ''}`}>
        <div className="container site-header__inner">
          <a href="#top" className="site-brand">
            <span>{PROFILE.name}</span>
          </a>

          <nav className="site-nav" aria-label="Primary navigation">
            {copy.nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="site-nav__link"
                aria-current={activeSection === item.id ? 'true' : undefined}
              >
                <span className="site-nav__idx">{item.idx}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="header-meta">
            <span className="live-clock" aria-label={`Local time in Paderborn: ${berlinTime}`}>
              Paderborn · {berlinTime}
            </span>

            <div className="lang-switch" role="group" aria-label="Language switcher">
              <button
                type="button"
                className={`lang-switch__btn ${lang === 'en' ? 'lang-switch__btn--active' : ''}`}
                aria-pressed={lang === 'en'}
                onClick={() => onChangeLang('en')}
              >
                EN
              </button>
              <button
                type="button"
                className={`lang-switch__btn ${lang === 'de' ? 'lang-switch__btn--active' : ''}`}
                aria-pressed={lang === 'de'}
                onClick={() => onChangeLang('de')}
              >
                DE
              </button>
            </div>

            <button
              type="button"
              className="theme-icon-btn"
              onClick={onToggleTheme}
              aria-pressed={theme === 'dark'}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>

            <button
              ref={menuBtnRef}
              type="button"
              className="mobile-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? copy.closeLabel : copy.menuLabel}
              title={menuOpen ? copy.closeLabel : copy.menuLabel}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <CloseIcon /> : <BurgerIcon />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <nav className="mobile-drawer__nav" aria-label="Mobile navigation">
            {copy.nav.map((item, idx) => (
              <a
                key={item.id}
                ref={idx === 0 ? firstDrawerLinkRef : undefined}
                href={`#${item.id}`}
                className="mobile-drawer__link"
                onClick={() => setMenuOpen(false)}
              >
                <span>{item.idx}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="mobile-drawer__foot">
            <span className="meta-label" style={{ color: 'var(--color-dark-muted)' }}>
              {copy.location} · {berlinTime}
            </span>

            <div className="header-meta">
              <div className="lang-switch" role="group" aria-label="Language switcher">
                <button
                  type="button"
                  className={`lang-switch__btn ${lang === 'en' ? 'lang-switch__btn--active' : ''}`}
                  aria-pressed={lang === 'en'}
                  onClick={() => onChangeLang('en')}
                >
                  EN
                </button>
                <button
                  type="button"
                  className={`lang-switch__btn ${lang === 'de' ? 'lang-switch__btn--active' : ''}`}
                  aria-pressed={lang === 'de'}
                  onClick={() => onChangeLang('de')}
                >
                  DE
                </button>
              </div>
              <button
                type="button"
                className="theme-icon-btn"
                onClick={onToggleTheme}
                aria-pressed={theme === 'dark'}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

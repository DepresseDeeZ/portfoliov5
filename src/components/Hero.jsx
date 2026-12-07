import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import { PROFILE, UI_COPY } from '../data/portfolio.js';

export function Hero({ lang, onSelectProject }) {
  const copy = UI_COPY[lang];
  const words = copy.heroCycleWords;
  const quotes = copy.heroHoverQuotes;

  const [wordIdx, setWordIdx] = useState(0);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [isHeadlineHovered, setIsHeadlineHovered] = useState(false);
  const [isWordHovered, setIsWordHovered] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const wordRef = useRef(null);
  const gsapRef = useRef(null);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotionRef.current) return;

    let cancelled = false;
    import('gsap').then(({ gsap }) => {
      if (!cancelled) gsapRef.current = gsap;
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const cycleWord = useCallback(
    (nextOverride) => {
      const animateSwap = () => {
        setWordIdx((prev) =>
          typeof nextOverride === 'number' ? nextOverride : (prev + 1) % words.length,
        );
      };

      const gsap = gsapRef.current;
      const el = wordRef.current;

      if (!gsap || !el || reducedMotionRef.current) {
        animateSwap();
        return;
      }

      gsap.killTweensOf(el);
      gsap.to(el, {
        yPercent: -105,
        opacity: 0,
        duration: 0.26,
        ease: 'power2.in',
        onComplete: () => {
          animateSwap();
          gsap.fromTo(
            el,
            { yPercent: 105, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.42, ease: 'power3.out', clearProps: 'transform,opacity' },
          );
        },
      });
    },
    [words.length],
  );

  useEffect(() => {
    if (isWordHovered || isPaused || reducedMotionRef.current) return;
    const id = window.setInterval(() => {
      cycleWord();
    }, 3200);
    return () => window.clearInterval(id);
  }, [isWordHovered, isPaused, cycleWord]);

  const advanceQuote = () => {
    setQuoteIdx((prev) => (prev + 1) % quotes.length);
  };

  const handleHeadlineEnter = () => {
    setIsHeadlineHovered(true);
    advanceQuote();
  };

  const handleHeadlineLeave = () => {
    setIsHeadlineHovered(false);
  };

  const handleWordEnter = () => {
    setIsWordHovered(true);
    cycleWord();
  };

  const handleWordLeave = () => {
    setIsWordHovered(false);
  };

  const handleWordClick = () => {
    cycleWord();
    setIsHeadlineHovered(true);
    advanceQuote();
  };

  const activeWord = words[wordIdx % words.length];
  const activeQuote = quotes[quoteIdx % quotes.length];

  return (
    <section id="top" className="hero" aria-label="Introduction">
      <div className="container">
        <div className="hero__topline" data-anim-rule>
          <div className="hero__identity">
            <span className="meta-label">{PROFILE.fullName}</span>
            <span className="meta-label" style={{ color: 'var(--color-text-muted)' }}>
              {copy.role}
            </span>
          </div>

          <div className="hero__status">
            <div className="status-pill meta-label" style={{ gap: '0.65rem', flexWrap: 'wrap' }}>
              <a href="/" className="editorial-link" style={{ color: 'var(--color-accent)' }}>Quest Room</a>
              <span aria-hidden="true" style={{ color: 'var(--color-text-muted)' }}>/</span>
              <a href="/v3/" className="editorial-link" style={{ color: 'var(--color-text-muted)' }}>Armory 3D</a>
              <span aria-hidden="true" style={{ color: 'var(--color-text-muted)' }}>·</span>
              <span>{copy.location}</span>
            </div>
            <span className="meta-label" style={{ color: 'var(--color-text-muted)' }}>
              {copy.status}
            </span>
          </div>
        </div>

        <div
          className="hero__headline-wrap"
          onPointerEnter={handleHeadlineEnter}
          onPointerLeave={handleHeadlineLeave}
        >
          <h1 className="hero__headline">
            <span className="hero__line">
              {copy.heroLine1.map((word, idx) => (
                <Fragment key={word}>
                  {idx > 0 && ' '}
                  <span className="hero__word">{word}</span>
                </Fragment>
              ))}
            </span>
            <span className="hero__line">
              {copy.heroLine2Prefix.map((word) => (
                <Fragment key={word}>
                  <span className="hero__word">{word}</span>{' '}
                </Fragment>
              ))}
              <span className="hero__word">
                <button
                  type="button"
                  className={`hero__cycle-btn ${isWordHovered ? 'hero__cycle-btn--active' : ''}`}
                  onPointerEnter={handleWordEnter}
                  onPointerLeave={handleWordLeave}
                  onFocus={() => {
                    setIsWordHovered(true);
                    setIsHeadlineHovered(true);
                  }}
                  onBlur={() => {
                    setIsWordHovered(false);
                    setIsHeadlineHovered(false);
                  }}
                  onClick={handleWordClick}
                  aria-label={`${activeWord}: click to cycle keyword`}
                >
                  <span className="hero__cycle-mask">
                    <em ref={wordRef} className="serif-italic hero__cycle-word">
                      {activeWord}
                    </em>
                  </span>
                </button>
              </span>
            </span>
            <span className="hero__line">
              {copy.heroLine3.map((word, idx) => (
                <Fragment key={word}>
                  {idx > 0 && ' '}
                  <span className="hero__word">{word}</span>
                </Fragment>
              ))}
            </span>
          </h1>
          <div className="hero__headline-foot">
            <div
              className={`hero__lore ${isHeadlineHovered ? 'hero__lore--visible' : ''}`}
              aria-live="polite"
            >
              <span className="meta-label hero__lore-tag">
                {isHeadlineHovered ? 'DEV LORE' : copy.heroHoverHint}
              </span>
              {isHeadlineHovered && <span className="hero__lore-quote">{activeQuote}</span>}
            </div>
            <button
              type="button"
              className="hero__pause-btn meta-label"
              aria-pressed={isPaused}
              onClick={() => setIsPaused((prev) => !prev)}
            >
              {isPaused ? copy.resumeMotion : copy.pauseMotion}
            </button>
          </div>
        </div>

        <div className="hero__bottom" data-anim-rule>
          <div className="hero__intro-col" data-hero-fade>
            <p className="hero__intro">{copy.heroIntro}</p>
            <div className="hero__actions">
              <a href="#work" className="action-btn action-btn--primary">
                <span>{copy.ctaWork}</span>
              </a>
              <a href="#contact" className="action-btn">
                <span>{copy.ctaContact}</span>
              </a>
            </div>
          </div>

          <div className="hero__index-col" data-hero-fade>
            <div className="meta-label hero__index-label">{copy.heroIndexLabel}</div>
            <div className="hero__index-list">
              {copy.heroIndexItems.map((item) => (
                <a
                  key={item.id}
                  href="#work"
                  className="hero__index-row"
                  onClick={() => onSelectProject(item.id)}
                >
                  <span className="hero__index-num">{item.index}</span>
                  <span>{item.title}</span>
                  <span className="hero__index-tag">{item.tag}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

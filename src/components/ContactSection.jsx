import { useEffect, useState } from 'react';
import { PROFILE, UI_COPY } from '../data/portfolio.js';

export function ContactSection({ lang }) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const copy = UI_COPY[lang];

  const contactLinks = [
    { idx: '01', label: copy.contactLabels.github, value: PROFILE.githubHandle, url: PROFILE.github, external: true },
    { idx: '02', label: copy.contactLabels.linkedin, value: PROFILE.linkedinHandle, url: PROFILE.linkedin, external: true },
    { idx: '03', label: copy.contactLabels.email, value: PROFILE.email, url: `mailto:${PROFILE.email}`, external: false },
    { idx: '04', label: copy.contactLabels.location, value: copy.location, url: null, external: false },
  ];

  useEffect(() => {
    if (!copied && !copyError) return;
    const timer = window.setTimeout(() => {
      setCopied(false);
      setCopyError(false);
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [copied, copyError]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopyError(false);
      setCopied(true);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  };

  return (
    <footer id="contact" className="contact-section section-anchor" aria-label={copy.contactKicker}>
      <div className="container">
        <div className="contact-grid">
          <div className="contact-invite-col">
            <span className="meta-label" style={{ color: 'var(--color-accent)' }}>
              {copy.contactKicker}
            </span>
            <h2 className="contact-title">
              {copy.contactTitlePrefix}
              <em className="serif-italic">{copy.contactTitleAccent}</em>
            </h2>
            <p className="hero__intro" style={{ maxWidth: '44ch' }}>
              {copy.contactCopy}
            </p>

            <div className="contact-email-row">
              <a href={`mailto:${PROFILE.email}`} className="contact-email-link editorial-link">
                {PROFILE.email}
              </a>
              <button
                type="button"
                className="action-btn"
                onClick={handleCopyEmail}
                aria-live="polite"
              >
                {copied ? copy.copiedBtn : copyError ? copy.copyError : copy.copyBtn}
              </button>
            </div>
          </div>

          <div className="contact-links-col">
            <ul className="contact-ledger">
              {contactLinks.map((item) => (
                <li key={item.idx}>
                  {item.url ? (
                    <a
                      href={item.url}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="contact-ledger__row"
                    >
                      <span className="meta-label contact-ledger__idx">[{item.idx}]</span>
                      <span className="meta-label">{item.label}</span>
                      <span className="meta-label" style={{ color: 'var(--color-text-muted)' }}>
                        {item.value}
                        {item.external ? ' ↗' : ''}
                      </span>
                    </a>
                  ) : (
                    <div className="contact-ledger__row">
                      <span className="meta-label contact-ledger__idx">[{item.idx}]</span>
                      <span className="meta-label">{item.label}</span>
                      <span className="meta-label" style={{ color: 'var(--color-text-muted)' }}>
                        {item.value}
                      </span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-wordmark-wrap" aria-hidden="true">
          <div className="footer-wordmark" data-parallax-wordmark>
            Umang Raval
          </div>
        </div>

        <div className="footer-colophon meta-label">
          <span>© 2026 {PROFILE.fullName}</span>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
            <a href="/" className="editorial-link">Quest Room</a>
            <span aria-hidden="true">/</span>
            <a href="/v3/" className="editorial-link">Armory 3D</a>
            <span aria-hidden="true">/</span>
            <span style={{ color: 'var(--color-accent)' }}>Lore Codex</span>
          </div>
          <span>{copy.location}</span>
        </div>
      </div>
    </footer>
  );
}

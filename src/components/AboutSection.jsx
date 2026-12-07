import { assetUrl, CAPABILITIES_DATA, PROFILE, UI_COPY } from '../data/portfolio.js';

export function AboutSection({ lang }) {
  const copy = UI_COPY[lang];
  const capabilities = CAPABILITIES_DATA[lang];

  return (
    <section id="about" className="about-section section-anchor" aria-label={copy.aboutKicker}>
      <div className="container">
        <div className="section-header" data-reveal-header>
          <span className="meta-label section-header__kicker">{copy.aboutKicker}</span>
          <h2 className="section-header__title">
            {copy.aboutTitlePrefix}
            <em className="serif-italic">{copy.aboutTitleAccent}</em>
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-portrait-col">
            <div className="about-portrait-frame" data-reveal-shutter>
              <img
                src={assetUrl('/images/umang-portrait-editorial.jpg')}
                alt={copy.aboutPortraitAlt}
                width={360}
                height={480}
                loading="lazy"
                decoding="async"
                className="about-portrait-img"
              />
            </div>
            <div className="meta-label" style={{ color: 'var(--color-dark-muted)' }}>
              {PROFILE.fullName} · {copy.location}
            </div>
            <div className="meta-label" style={{ color: 'var(--color-dark-muted)' }}>
              {copy.aboutLanguages}
            </div>
          </div>

          <div className="about-bio-col">
            <p className="about-lead">{copy.aboutLead}</p>

            <div className="about-paragraphs">
              <p>{copy.aboutP1}</p>
              <p>{copy.aboutP2}</p>
            </div>
          </div>
        </div>

        <div className="capabilities-wrap">
          <div className="meta-label capabilities-heading">{copy.skillsHeading}</div>

          <div>
            {capabilities.map((cap) => (
              <div key={cap.index} className="capability-row" data-reveal-row>
                <span className="meta-label capability-row__idx">[{cap.index}]</span>
                <h3 className="capability-row__title">{cap.title}</h3>
                <div>
                  <p className="capability-row__detail">{cap.detail}</p>
                  <ul className="stack-list">
                    {cap.tags.map((tag) => (
                      <li key={tag} className="stack-tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { EDUCATION_DATA, EXPERIENCE_DATA, UI_COPY } from '../data/portfolio.js';

export function ExperienceSection({ lang }) {
  const copy = UI_COPY[lang];
  const experience = EXPERIENCE_DATA[lang];
  const education = EDUCATION_DATA[lang];

  return (
    <section
      id="experience"
      className="archive-section section-anchor"
      aria-label={copy.expKicker}
    >
      <div className="container">
        <div className="section-header section-header--light" data-reveal-header>
          <span className="meta-label section-header__kicker">{copy.expKicker}</span>
          <h2 className="section-header__title">
            {copy.expTitlePrefix}
            <em className="serif-italic">{copy.expTitleAccent}</em>
          </h2>
        </div>

        <div className="career-block">
          <div className="meta-label career-block__label">{copy.expHeading}</div>
          <ul className="archive-list">
            {experience.map((item) => (
              <li key={item.title} className="career-row" data-reveal-row>
                <span className="meta-label" style={{ color: 'var(--color-accent)' }}>
                  {item.period}
                </span>

                <div>
                  <h3 className="archive-row__title">{item.title}</h3>
                  <div className="meta-label archive-row__context">{item.org}</div>
                </div>

                <div className="archive-row__summary">
                  <ul className="experience-bullets">
                    {item.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="career-block">
          <div className="meta-label career-block__label">{copy.eduHeading}</div>
          <ul className="archive-list">
            {education.map((item) => (
              <li key={item.title} className="career-row" data-reveal-row>
                <span className="meta-label" style={{ color: 'var(--color-accent)' }}>
                  {item.period}
                </span>

                <div>
                  <h3 className="archive-row__title">{item.title}</h3>
                  <div className="meta-label archive-row__context">{item.org}</div>
                </div>

                <p className="archive-row__summary">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

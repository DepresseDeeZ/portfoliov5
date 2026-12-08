import { useCallback, useEffect, useRef, useState } from 'react';
import { assetUrl, PROJECTS_DATA, UI_COPY } from '../data/portfolio.js';
import { ProjectPlate } from './ProjectPlate.jsx';

export function ProjectExhibition({ lang, activeProjectId, onSelectProject }) {
  const projects = PROJECTS_DATA[lang];
  const copy = UI_COPY[lang];

  const activeIndex = Math.max(
    0,
    projects.findIndex((item) => item.id === activeProjectId),
  );
  const project = projects[activeIndex];

  const [blueprintLocked, setBlueprintLocked] = useState(false);
  const [lensHovering, setLensHovering] = useState(false);
  const [supportsFinePointer, setSupportsFinePointer] = useState(false);
  const [hoveredStripId, setHoveredStripId] = useState(null);

  const stageRef = useRef(null);
  const stripRef = useRef(null);
  const hoverCardRef = useRef(null);
  const tabRefs = useRef({});
  const rafRef = useRef(0);
  const stripRafRef = useRef(0);
  const pointerRef = useRef({ x: 50, y: 50 });
  const stripPointerRef = useRef({ x: 0, y: 0, vx: 0 });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setSupportsFinePointer(mq.matches && !reduced.matches);
    update();
    mq.addEventListener('change', update);
    reduced.addEventListener('change', update);
    return () => {
      mq.removeEventListener('change', update);
      reduced.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      if (stripRafRef.current) window.cancelAnimationFrame(stripRafRef.current);
    };
  }, []);

  const handlePointerMove = useCallback(
    (event) => {
      if (!supportsFinePointer || blueprintLocked || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
      const y = Math.max(0, Math.min(rect.height, event.clientY - rect.top));
      pointerRef.current = { x, y };

      if (!rafRef.current) {
        rafRef.current = window.requestAnimationFrame(() => {
          rafRef.current = 0;
          if (!stageRef.current) return;
          stageRef.current.style.setProperty('--lens-x', `${pointerRef.current.x}px`);
          stageRef.current.style.setProperty('--lens-y', `${pointerRef.current.y}px`);
        });
      }
    },
    [supportsFinePointer, blueprintLocked],
  );

  const handleStripPointerMove = useCallback(
    (event) => {
      if (!supportsFinePointer || !stripRef.current) return;
      const rect = stripRef.current.getBoundingClientRect();
      const targetX = Math.max(170, Math.min(rect.width - 170, event.clientX - rect.left));
      const targetY = Math.max(40, Math.min(rect.height - 40, event.clientY - rect.top));
      const deltaX = targetX - stripPointerRef.current.x;
      stripPointerRef.current = {
        x: targetX,
        y: targetY,
        vx: Math.max(-5, Math.min(5, deltaX * 0.16)),
      };

      if (!stripRafRef.current) {
        stripRafRef.current = window.requestAnimationFrame(() => {
          stripRafRef.current = 0;
          if (!hoverCardRef.current) return;
          hoverCardRef.current.style.setProperty('--preview-x', `${stripPointerRef.current.x}px`);
          hoverCardRef.current.style.setProperty('--preview-y', `${stripPointerRef.current.y}px`);
          hoverCardRef.current.style.setProperty('--preview-tilt', `${stripPointerRef.current.vx}deg`);
        });
      }
    },
    [supportsFinePointer],
  );

  const stepProject = (delta) => {
    const nextIdx = (activeIndex + delta + projects.length) % projects.length;
    onSelectProject(projects[nextIdx].id);
  };

  const handleTabKeyDown = (event, idx) => {
    let targetIdx = null;
    if (event.key === 'ArrowRight') {
      targetIdx = (idx + 1) % projects.length;
    } else if (event.key === 'ArrowLeft') {
      targetIdx = (idx - 1 + projects.length) % projects.length;
    } else if (event.key === 'Home') {
      targetIdx = 0;
    } else if (event.key === 'End') {
      targetIdx = projects.length - 1;
    }

    if (targetIdx !== null) {
      event.preventDefault();
      const targetProject = projects[targetIdx];
      onSelectProject(targetProject.id);
      tabRefs.current[targetProject.id]?.focus();
    }
  };

  const selectFromStrip = (id) => {
    onSelectProject(id);
    const workEl = document.getElementById('work');
    if (!workEl) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    workEl.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  const hoveredProject = hoveredStripId
    ? projects.find((item) => item.id === hoveredStripId)
    : null;

  const lensActive = supportsFinePointer && lensHovering && !blueprintLocked;

  return (
    <section id="work" className="work-section section-anchor" aria-label={copy.workKicker}>
      <div className="container">
        <div className="section-header" data-reveal-header>
          <span className="meta-label section-header__kicker">{copy.workKicker}</span>
          <h2 className="section-header__title">
            {copy.workTitlePrefix}
            <em className="serif-italic">{copy.workTitleAccent}</em>
          </h2>
        </div>

        <div className="exhibition-controls">
          <div className="exhibition-tabs" role="tablist" aria-label="Featured projects">
            {projects.map((item, idx) => (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[item.id] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${item.id}`}
                tabIndex={item.id === project.id ? 0 : -1}
                aria-selected={item.id === project.id}
                aria-controls={`panel-${item.id}`}
                className="exhibition-tab"
                onClick={() => onSelectProject(item.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
              >
                <span>{item.index}</span>
                <span>{item.title}</span>
              </button>
            ))}
          </div>

          <div className="exhibition-nav-arrows">
            <button
              type="button"
              className="icon-square-btn"
              onClick={() => stepProject(-1)}
              aria-label="Previous project"
            >
              ←
            </button>
            <span className="meta-label" style={{ color: 'var(--color-dark-muted)' }}>
              {project.index} / 0{projects.length}
            </span>
            <button
              type="button"
              className="icon-square-btn"
              onClick={() => stepProject(1)}
              aria-label="Next project"
            >
              →
            </button>
          </div>
        </div>

        <div
          key={project.id}
          id={`panel-${project.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${project.id}`}
          className="exhibition-stage exhibition-stage--enter"
        >
          <div className="exhibition-visual-col">
            <div className="xray-toolbar">
              <span className="meta-label xray-hint">
                {supportsFinePointer ? copy.xrayHintPointer : copy.xrayHintTouch}
              </span>
              <button
                type="button"
                className="xray-toggle-btn"
                aria-pressed={blueprintLocked}
                onClick={() => setBlueprintLocked((prev) => !prev)}
              >
                <span>{blueprintLocked ? copy.btnSurface : copy.btnBlueprint}</span>
              </button>
            </div>

            <div
              ref={stageRef}
              className="xray-stage"
              onPointerEnter={() => setLensHovering(true)}
              onPointerLeave={() => setLensHovering(false)}
              onPointerMove={handlePointerMove}
            >
              <div className="xray-surface-layer">
                <ProjectPlate project={project} isEager={activeIndex === 0} />
              </div>

              <div
                className={`xray-blueprint-layer ${
                  blueprintLocked
                    ? 'xray-blueprint-layer--full'
                    : lensActive
                      ? 'xray-blueprint-layer--lens'
                      : ''
                }`}
                aria-hidden={!blueprintLocked}
              >
                <div className="blueprint-top">
                  <span className="meta-label blueprint-badge">
                    Blueprint // {project.index} {project.title}
                  </span>
                  <span className="meta-label" style={{ color: 'var(--color-dark-muted)' }}>
                    {project.blueprint.heading}
                  </span>
                </div>

                <div className="blueprint-grid">
                  {project.blueprint.nodes.map((node) => (
                    <div key={node.label} className="blueprint-node">
                      <span className="blueprint-node__title">{node.label}</span>
                      <span className="blueprint-node__desc">{node.detail}</span>
                    </div>
                  ))}
                </div>

                <div className="blueprint-contract">{project.blueprint.contract}</div>
              </div>

              {lensActive && <div className="xray-reticle" aria-hidden="true" />}
            </div>

            <details className="blueprint-disclosure">
              <summary>
                <span>
                  {copy.archNotesPrefix} · {project.blueprint.heading}
                </span>
                <span aria-hidden="true">+</span>
              </summary>
              <div className="blueprint-disclosure__body">
                {project.blueprint.nodes.map((node) => (
                  <div key={node.label} className="blueprint-node">
                    <span className="blueprint-node__title">{node.label}</span>
                    <span className="blueprint-node__desc">{node.detail}</span>
                  </div>
                ))}
              </div>
            </details>
          </div>

          <div className="exhibition-info-col">
            <div className="project-meta-top">
              <span className="meta-label" style={{ color: 'var(--color-accent-bright)' }}>
                [{project.index}] {project.category}
              </span>
              <span className="meta-label" style={{ color: 'var(--color-dark-muted)' }}>
                {project.year}
              </span>
            </div>

            <div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-subtitle" style={{ marginTop: '0.55rem' }}>
                {project.subtitle}
              </p>
            </div>

            <p className="project-copy">{project.summary}</p>

            <div>
              <div className="meta-label project-block-label">{copy.contributionLabel}</div>
              <p className="project-copy">{project.contribution}</p>
            </div>

            <div>
              <div className="meta-label project-block-label">{copy.stackLabel}</div>
              <ul className="stack-list">
                {project.stack.map((tech) => (
                  <li key={tech} className="stack-tag">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="project-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <a
                href={project.link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="action-btn action-btn--primary"
              >
                <span>{project.link.label}</span>
                <span aria-hidden="true">↗</span>
              </a>
              {project.repo ? (
                <a
                  href={project.repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="action-btn"
                >
                  <span>{project.repo.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>

        <div
          ref={stripRef}
          className="exhibition-strip"
          aria-label="Quick project index with hover preview"
          onPointerMove={handleStripPointerMove}
          onPointerLeave={() => setHoveredStripId(null)}
        >
          {projects.map((item) => (
            <button
              key={item.id}
              type="button"
              className="exhibition-strip__row"
              aria-current={item.id === project.id ? 'true' : undefined}
              onPointerEnter={() => setHoveredStripId(item.id)}
              onFocus={() => setHoveredStripId(item.id)}
              onBlur={() => setHoveredStripId(null)}
              onClick={() => selectFromStrip(item.id)}
            >
              <span className="meta-label" style={{ color: 'var(--color-accent-bright)' }}>
                {item.index}
              </span>
              <span className="exhibition-strip__title">{item.title}</span>
              <span
                className="exhibition-strip__sub"
                style={{ color: 'var(--color-dark-muted)', fontSize: '0.92rem' }}
              >
                {item.subtitle}
              </span>
              <span
                className="meta-label exhibition-strip__cat"
                style={{ color: 'var(--color-dark-muted)' }}
              >
                {item.year}
              </span>
              <span className="meta-label" aria-hidden="true">
                {item.id === project.id ? copy.stripActive : copy.stripInspect}
              </span>
            </button>
          ))}

          {supportsFinePointer && (
            <div
              ref={hoverCardRef}
              className={`strip-hover-preview ${hoveredProject ? 'strip-hover-preview--visible' : ''}`}
              aria-hidden="true"
            >
              {hoveredProject && (
                <>
                  <div className="strip-hover-preview__bar">
                    <span className="meta-label" style={{ color: 'var(--color-accent-bright)' }}>
                      [{hoveredProject.index}] {hoveredProject.title}
                    </span>
                    <span className="meta-label" style={{ color: 'var(--color-dark-muted)' }}>
                      {hoveredProject.year}
                    </span>
                  </div>
                  <div className="strip-hover-preview__media">
                    <img
                      src={assetUrl(hoveredProject.preview.src)}
                      alt=""
                      width={hoveredProject.preview.width}
                      height={hoveredProject.preview.height}
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                  <div className="strip-hover-preview__foot meta-label">
                    {hoveredProject.preview.domain}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

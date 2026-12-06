import { useEffect, useState } from 'react';
import { PROJECTS_DATA, UI_COPY } from './data/portfolio.js';
import { Header } from './components/Header.jsx';
import { Hero } from './components/Hero.jsx';
import { ProjectExhibition } from './components/ProjectExhibition.jsx';
import { ExperienceSection } from './components/ExperienceSection.jsx';
import { AboutSection } from './components/AboutSection.jsx';
import { ContactSection } from './components/ContactSection.jsx';

function getInitialTheme() {
  if (typeof document !== 'undefined' && document.documentElement.dataset.theme) {
    return document.documentElement.dataset.theme;
  }
  return 'light';
}

function getInitialLang() {
  try {
    const saved = localStorage.getItem('ur-lang');
    if (saved === 'en' || saved === 'de') return saved;
  } catch {
    // Ignore storage restriction
  }
  return 'en';
}

export default function App() {
  const [lang, setLang] = useState(getInitialLang);
  const [activeProjectId, setActiveProjectId] = useState(PROJECTS_DATA.en[0].id);
  const [activeSection, setActiveSection] = useState('work');
  const [darkHeader, setDarkHeader] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem('ur-theme', next);
      } catch {
        // Ignore storage restriction
      }
      return next;
    });
  };

  const changeLang = (nextLang) => {
    setLang(nextLang);
    document.documentElement.lang = nextLang;
    try {
      localStorage.setItem('ur-lang', nextLang);
    } catch {
      // Ignore storage restriction
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0E0E0D' : '#F3F1EC');
    }
  }, [theme]);

  useEffect(() => {
    const sections = ['top', 'work', 'experience', 'about', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.id;
          if (id === 'work' || id === 'experience' || id === 'about' || id === 'contact') {
            setActiveSection(id);
          }
          setDarkHeader(id === 'work' || id === 'about');
        }
      },
      { rootMargin: '-25% 0px -65% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ctx;
    let cancelled = false;

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });

          heroTl
            .from('.hero__word', {
              yPercent: 118,
              rotateZ: 1.8,
              opacity: 0,
              duration: 0.85,
              stagger: 0.048,
              clearProps: 'transform,opacity',
            })
            .from(
              '[data-anim-rule]',
              {
                opacity: 0,
                y: 12,
                duration: 0.55,
                stagger: 0.08,
                clearProps: 'transform,opacity',
              },
              '-=0.52',
            )
            .from(
              '[data-hero-fade]',
              {
                opacity: 0,
                y: 18,
                duration: 0.6,
                stagger: 0.1,
                clearProps: 'transform,opacity',
              },
              '-=0.45',
            );

          gsap.utils.toArray('[data-reveal-header]').forEach((headerEl) => {
            gsap.from(headerEl, {
              y: 26,
              opacity: 0,
              duration: 0.7,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: headerEl,
                start: 'top 86%',
                once: true,
              },
            });
          });

          gsap.utils.toArray('[data-reveal-row]').forEach((rowEl) => {
            gsap.from(rowEl, {
              y: 20,
              opacity: 0,
              duration: 0.58,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: rowEl,
                start: 'top 90%',
                once: true,
              },
            });
          });

          const shutterEl = document.querySelector('[data-reveal-shutter]');
          if (shutterEl) {
            gsap.from(shutterEl, {
              clipPath: 'inset(10% 0% 10% 0%)',
              duration: 0.85,
              ease: 'power3.out',
              clearProps: 'clipPath',
              scrollTrigger: {
                trigger: shutterEl,
                start: 'top 85%',
                once: true,
              },
            });
          }

          const wordmark = document.querySelector('[data-parallax-wordmark]');
          if (wordmark) {
            gsap.fromTo(
              wordmark,
              { yPercent: -10 },
              {
                yPercent: 4,
                ease: 'none',
                scrollTrigger: {
                  trigger: '#contact',
                  start: 'top bottom',
                  end: 'bottom bottom',
                  scrub: 0.6,
                },
              },
            );
          }
        });
      },
    );

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  const copy = UI_COPY[lang];

  return (
    <>
      <a href="#main-content" className="skip-link">
        {copy.skipLink}
      </a>

      <div className="paper-grain" aria-hidden="true" />

      <Header
        activeSection={activeSection}
        darkHeader={darkHeader}
        theme={theme}
        onToggleTheme={toggleTheme}
        lang={lang}
        onChangeLang={changeLang}
      />

      <main id="main-content">
        <Hero lang={lang} onSelectProject={setActiveProjectId} />

        <div className="chapter-dark">
          <ProjectExhibition
            lang={lang}
            activeProjectId={activeProjectId}
            onSelectProject={setActiveProjectId}
          />
        </div>

        <ExperienceSection lang={lang} />

        <div className="chapter-dark">
          <AboutSection lang={lang} />
        </div>
      </main>

      <ContactSection lang={lang} />
    </>
  );
}

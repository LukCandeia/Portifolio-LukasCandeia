import { PortfolioIcon } from './components/PortfolioIcon.jsx';
import { useEffect, useState } from 'react';
import { copy } from './content.js';
import { uiCopy } from './ui-copy.js';
import { ToolsCarousel } from './components/ToolsCarousel.jsx';
import { Projects } from './components/Projects.jsx';
import { Contact } from './components/Contact.jsx';

function readPreference(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [language, setLanguage] = useState(() =>
    readPreference('portfolio-language', 'pt') === 'en' ? 'en' : 'pt',
  );
  const [theme, setTheme] = useState(() =>
    readPreference('portfolio-theme', 'light') === 'dark' ? 'dark' : 'light',
  );
  const t = copy[language];
  const ui = uiCopy[language];

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
    document.documentElement.dataset.theme = theme;
    document.title =
      language === 'pt'
        ? 'Lukas Candeia | Engenheiro de software em formação'
        : 'Lukas Candeia | Software engineer in training';
    document.querySelector('meta[name="description"]').content = t.intro;
    document.querySelector('meta[name="theme-color"]').content =
      theme === 'dark' ? '#101010' : '#efefed';
    try {
      localStorage.setItem('portfolio-language', language);
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      /* O site também funciona sem armazenamento local. */
    }
  }, [language, theme, t]);

  return (
    <>
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <header className="header wrap">
        <a className="brand" href="#home" aria-label="Lukas Candeia">
          <span className="brand-symbol">
            Lk
            <span>
              <PortfolioIcon />
            </span>
          </span>
          <span>
            Lukas Candeia<span className="brand-sub">{t.portfolio}</span>
          </span>
        </a>
        <nav aria-label={t.navigation} id="navigation">
          <a href="#projects">{t.projects}</a>
          <a href="#experience">{t.experiences}</a>
          <a href="#about">{t.about}</a>
          <a href="#contact">{t.contact}</a>
        </nav>
        <div className="controls">
          <a className="nav-cv" href={t.cvFile} download aria-label={t.downloadCvLabel}>
            CV <PortfolioIcon kind="down" />
          </a>
          <div className="language" role="group" aria-label={t.language}>
            <button aria-pressed={language === 'pt'} onClick={() => setLanguage('pt')}>
              PT
            </button>
            <span>/</span>
            <button aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>
              EN
            </button>
          </div>
          <button
            className="theme-toggle"
            id="theme-toggle"
            aria-label={t[theme === 'dark' ? 'light' : 'dark']}
            aria-pressed={theme === 'dark'}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M20 14.2A8.5 8.5 0 0 1 9.8 4a8.5 8.5 0 1 0 10.2 10.2Z" />
            </svg>
          </button>
        </div>
      </header>
      <main id="main" className="wrap">
        <section className="bento" id="home" aria-label={t.presentation}>
          <div className="glass introduction">
            <div className="intro-top">
              <span className="small">{t.opportunity}</span>
              <span className="tiny">&lt;/&gt;</span>
            </div>
            <div>
              <p className="hello">{t.hello}</p>
              <h1>{t.headline}</h1>
              <p className="intro-copy">{t.intro}</p>
            </div>
            <div className="intro-bottom">
              <a className="button primary" href={t.cvFile} download aria-label={t.downloadCvLabel}>
                {t.downloadCv}
                <span aria-hidden="true">
                  <PortfolioIcon kind="down" />
                </span>
              </a>
              <a className="button secondary" href="#contact">
                {t.talk}
                <span aria-hidden="true">
                  <PortfolioIcon />
                </span>
              </a>
            </div>
          </div>
          <div className="glass identity">
            <div className="identity-top">
              <span>{t.inProgress}</span>
              <span aria-hidden="true">
                <PortfolioIcon kind="spark" />
              </span>
            </div>
            <div className="monogram" aria-hidden="true">
              Lk<span>.</span>
            </div>
            <div className="identity-bottom">
              <span>Lukas Candeia</span>
              <span>{t.developer}</span>
            </div>
          </div>
          <div className="glass status-card">
            <span className="card-label">{ui.status}</span>
            <p>
              <span className="status-dot" />
              <strong>{ui.work}</strong>
            </p>
          </div>
        </section>
        <Projects language={language} text={t} />
        <section
          className="section experience-section"
          id="experience"
          aria-labelledby="experience-heading"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t.experienceLabel}</p>
              <h2 id="experience-heading">{t.experienceHeading}</h2>
            </div>
          </div>
          <div className="experience-list">
            {t.experience.map(([place, period, title, description]) => (
              <article key={title}>
                <span className="experience-icon" aria-hidden="true">
                  <PortfolioIcon />
                </span>
                <div>
                  <p className="experience-meta">
                    <span>{place}</span>
                    <span>{period}</span>
                  </p>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="about-section section" id="about" aria-labelledby="about-heading">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t.aboutLabel}</p>
              <h2 id="about-heading">{t.aboutHeading}</h2>
            </div>
          </div>
          <div className="about-grid">
            <div className="about-copy">
              <p className="lead">{t.aboutLead}</p>
              <p>{t.aboutCopy}</p>
              <p>{t.aboutCopy2}</p>
              <div className="practice-list">
                {t.practices.map(([title, description]) => (
                  <div className="glass practice-card" key={title}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div id="stack">
              <p className="eyebrow">{t.stackLabel}</p>
              <h3 className="stack-heading">{t.stackHeading}</h3>
              <p className="stack-hint">{t.stackHint}</p>
              <div className="stack-grid">
                {t.stack.map(([title, skills]) => (
                  <article className="glass stack-card" key={title}>
                    <h4>{title}</h4>
                    <div className="tags">
                      {skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
          <ToolsCarousel text={ui} />
        </section>
        <Contact language={language} theme={theme} text={t} ui={ui} />
      </main>
      <footer className="wrap">
        <span>© 2026 Lukas Candeia</span>
        <span>{t.footer}</span>
        <a href="#home">
          {t.backTop} <PortfolioIcon kind="up" />
        </a>
      </footer>
    </>
  );
}

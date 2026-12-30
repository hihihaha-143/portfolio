import { Icon } from './Icons';
import { Mascot } from './Mascot';
import { LangSwitch } from './LangSwitch';
import { About } from '../sections/About';
import { Projects } from '../sections/Projects';
import { Stack } from '../sections/Stack';
import { Contact } from '../sections/Contact';
import { Cv } from '../sections/Cv';
import { profile, tr, ui, type Lang, type Project } from '../content';

export function Mobile({
  lang,
  onLang,
  onOpenCase,
}: {
  lang: Lang;
  onLang: (lang: Lang) => void;
  onOpenCase: (project: Project) => void;
}) {
  const openProject = (project: Project) => {
    if (project.kind === 'slot') scrollToContact();
    else onOpenCase(project);
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="app app--mobile">
      <div className="wall">
        <span className="wall__mark">susa</span>
      </div>

      <header className="mhead">
        <div className="mhead__row">
          <span className="mhead__brand">
            <Mascot className="mhead__cat" />
            susa.os
          </span>
          <LangSwitch lang={lang} onChange={onLang} />
        </div>
        <nav className="mnav" aria-label={tr(ui.desktop, lang)}>
          <a href="#about">{tr(ui.about, lang)}</a>
          <a href="#projects">{tr(ui.projects, lang)}</a>
          <a href="#stack">{tr(ui.stack, lang)}</a>
          <a href="#contact">{tr(ui.contact, lang)}</a>
          <a href="#cv">{tr(ui.cv, lang)}</a>
        </nav>
      </header>

      <main className="mbody">
        <section className="mhero">
          <div className="mhero__ava">
            <Mascot variant="sketch" />
          </div>
          <h1 className="mhero__name">{tr(profile.name, lang)}</h1>
          <p className="mhero__role">{tr(profile.role, lang)}</p>
          <p className="mhero__meta">
            @{profile.nick} · {tr(profile.location, lang)}
          </p>
          <p className="mhero__looking">{tr(profile.lookingFor, lang)}</p>
          <p className="mhero__status">
            <span className="dot" aria-hidden="true" />
            {tr(profile.status, lang)}
          </p>
          <div className="mhero__links">
            <a
              className="btn"
              href="https://github.com/hihihaha-143"
              target="_blank"
              rel="noreferrer noopener"
            >
              <Icon name="github" size={14} />
              github
            </a>
            <button type="button" className="btn btn--accent" onClick={scrollToContact}>
              {tr(ui.contact, lang)}
              <Icon name="arrow" size={14} />
            </button>
          </div>
        </section>

        <div className="mcard" id="about">
          <About lang={lang} compact />
        </div>

        <div className="mcard" id="projects">
          <Projects lang={lang} onOpen={openProject} />
        </div>

        <div className="mcard" id="stack">
          <Stack lang={lang} />
        </div>

        <div className="mcard" id="contact">
          <Contact lang={lang} />
        </div>

        <div className="mcard" id="cv">
          <Cv lang={lang} />
        </div>

        <p className="mfoot">
          susa.os · сайт: React 18 + TypeScript + Vite · {tr(ui.footer, lang)}
        </p>
      </main>
    </div>
  );
}

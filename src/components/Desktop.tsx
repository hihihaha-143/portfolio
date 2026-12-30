import { useEffect, useState } from 'react';
import { Icon, type IconName } from './Icons';
import { FolderIcon } from './FolderIcon';
import { Mascot } from './Mascot';
import { Win } from './Win';
import { About } from '../sections/About';
import { Projects } from '../sections/Projects';
import { Stack } from '../sections/Stack';
import { Contact } from '../sections/Contact';
import { Cv } from '../sections/Cv';
import { profile, tr, ui, type Lang, type Project } from '../content';

type WinId = 'about' | 'projects' | 'stack' | 'contact' | 'cv';

const WINDOWS: Record<WinId, { path: string; icon: IconName; className: string }> = {
  about: { path: 'C:\\susa\\about_me.txt', icon: 'user', className: 'win--about' },
  projects: { path: 'C:\\susa\\projects', icon: 'folder', className: 'win--projects' },
  stack: { path: 'C:\\susa\\stack.sys', icon: 'layers', className: 'win--stack' },
  contact: { path: 'C:\\susa\\contact.txt', icon: 'mail', className: 'win--contact' },
  cv: { path: 'C:\\susa\\cv.pdf', icon: 'doc', className: 'win--cv' },
};

const LEFT_ICONS: WinId[] = ['about', 'projects', 'stack', 'contact'];

const WIN_IDS = Object.keys(WINDOWS) as WinId[];

function readHash(): WinId | null {
  const id = window.location.hash.replace(/^#/, '');
  return WIN_IDS.includes(id as WinId) ? (id as WinId) : null;
}

function Doodles() {
  return (
    <div className="doodles" aria-hidden="true">
      <svg className="doodle doodle--star" viewBox="0 0 40 40">
        <path d="M20 2 24 16 38 20 24 24 20 38 16 24 2 20 16 16Z" />
      </svg>
      <svg className="doodle doodle--heart" viewBox="0 0 48 44">
        <path d="M24 40C21 36 6 27 6 16A9.5 9.5 0 0 1 24 10 9.5 9.5 0 0 1 42 16c0 11-15 20-18 24Z" />
      </svg>
      <svg className="doodle doodle--flower" viewBox="0 0 52 52">
        <circle cx="26" cy="12" r="7" />
        <circle cx="26" cy="40" r="7" />
        <circle cx="12" cy="26" r="7" />
        <circle cx="40" cy="26" r="7" />
        <circle cx="26" cy="26" r="4" />
      </svg>
      <svg className="doodle doodle--squiggle" viewBox="0 0 120 40">
        <path d="M4 30c14 0 10-20 24-20s10 20 24 20 10-20 24-20 10 20 24 20" />
      </svg>
      <svg className="doodle doodle--spiral" viewBox="0 0 64 64">
        <path d="M33 34c0-5 8-5 8 0s-8 9-16 6S13 27 22 17s27-6 33 11c4 12-3 26-16 31-9 4-22 1-29-8" />
      </svg>
    </div>
  );
}

export function Desktop({
  lang,
  onLang,
  onOpenCase,
}: {
  lang: Lang;
  onLang: (lang: Lang) => void;
  onOpenCase: (project: Project) => void;
}) {
  const [active, setActive] = useState<WinId | null>(() => readHash() ?? 'about');
  const [maximized, setMaximized] = useState(false);
  const [clock, setClock] = useState(() => formatClock());

  useEffect(() => {
    const timer = window.setInterval(() => setClock(formatClock()), 15000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const hash = active ? `#${active}` : '';
    if (window.location.hash !== hash) {
      const next = hash || window.location.pathname + window.location.search;
      window.history.replaceState(null, '', next);
    }
  }, [active]);

  const open = (id: WinId) => {
    setActive(id);
    setMaximized(false);
  };

  const close = () => {
    setActive(null);
    setMaximized(false);
  };

  const openProject = (project: Project) => {
    if (project.kind === 'slot') open('contact');
    else onOpenCase(project);
  };

  const activeMeta = active ? WINDOWS[active] : null;
  const shortTitle = activeMeta?.path.split('\\').pop() ?? '';

  return (
    <div className="app app--desktop">
      <div className="wall">
        <span className="wall__mark" aria-hidden="true" data-impeccable-ignore="low-contrast">
          susa
        </span>
        <Doodles />
      </div>

      <div className="desk">
        <aside className="rail rail--left" aria-label={tr(ui.desktop, lang)}>
          {LEFT_ICONS.map((id) => (
            <button
              key={id}
              type="button"
              className="icon-btn"
              onClick={() => open(id)}
              aria-pressed={active === id}
            >
              <span className="icon-btn__glyph">
                <FolderIcon kind={id} />
              </span>
              <span className="icon-btn__label">{tr(ui[id], lang)}</span>
            </button>
          ))}
        </aside>

        <main className="stage">
          {active && activeMeta ? (
            <Win
              key={active}
              title={activeMeta.path}
              icon={activeMeta.icon}
              lang={lang}
              className={activeMeta.className}
              maximized={maximized}
              onClose={close}
              onMinimize={close}
              onToggleMax={() => setMaximized((value) => !value)}
            >
              {active === 'about' && (
                <About
                  lang={lang}
                  onProjects={() => open('projects')}
                  onCv={() => open('cv')}
                />
              )}
              {active === 'projects' && <Projects lang={lang} onOpen={openProject} />}
              {active === 'stack' && <Stack lang={lang} />}
              {active === 'contact' && <Contact lang={lang} />}
              {active === 'cv' && <Cv lang={lang} />}
            </Win>
          ) : (
            <div className="empty">
              <Mascot className="empty__cat" />
              <h1 className="empty__title">susa</h1>
              <p className="empty__role">{tr(profile.role, lang)}</p>
              <p className="stage__hint">{tr(ui.hint, lang)}</p>
            </div>
          )}
        </main>

        <aside className="rail rail--right">
          <a
            className="icon-btn"
            href="https://github.com/hihihaha-143"
            target="_blank"
            rel="noreferrer noopener"
          >
            <span className="icon-btn__glyph">
              <FolderIcon kind="github" />
            </span>
            <span className="icon-btn__label">github</span>
          </a>
          <button type="button" className="icon-btn" onClick={() => open('cv')}>
            <span className="icon-btn__glyph">
              <FolderIcon kind="cv" />
            </span>
            <span className="icon-btn__label">{tr(ui.cv, lang)}</span>
          </button>
        </aside>
      </div>

      <footer className="taskbar">
        <button type="button" className="start" onClick={() => open('about')}>
          <Mascot className="start__cat" />
          <span>{ui.start}</span>
        </button>

        <div className="taskbar__tabs">
          {active ? (
            <button
              type="button"
              className="tab tab--on"
              onClick={close}
              aria-pressed="true"
              title={tr(ui.minimize, lang)}
            >
              <Icon name={WINDOWS[active].icon} size={13} />
              <span>{shortTitle}</span>
            </button>
          ) : (
            <span className="tab tab--off">{tr(ui.desktop, lang)}</span>
          )}
        </div>

        <div className="taskbar__spacer" />

        <span className="taskbar__status">
          <span className="dot" aria-hidden="true" />
          {tr(profile.status, lang)}
        </span>

        <span className="taskbar__build">сайт: React 18 · TS · Vite</span>

        <div className="lang" role="group" aria-label="Language / Язык">
          <button
            type="button"
            className={lang === 'ru' ? 'on' : undefined}
            onClick={() => onLang('ru')}
            aria-pressed={lang === 'ru'}
          >
            RU
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            className={lang === 'en' ? 'on' : undefined}
            onClick={() => onLang('en')}
            aria-pressed={lang === 'en'}
          >
            EN
          </button>
        </div>

        <time className="clock" aria-label={clock}>
          {clock}
        </time>
      </footer>
    </div>
  );
}

function formatClock() {
  return new Intl.DateTimeFormat('ru-RU', { hour: '2-digit', minute: '2-digit' }).format(new Date());
}

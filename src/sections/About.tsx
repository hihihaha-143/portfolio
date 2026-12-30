import { Icon } from '../components/Icons';
import { Mascot } from '../components/Mascot';
import { education, experience, profile, tr, ui, type Lang } from '../content';

export function About({
  lang,
  compact = false,
  onProjects,
  onCv,
}: {
  lang: Lang;
  compact?: boolean;
  onProjects?: () => void;
  onCv?: () => void;
}) {
  return (
    <section className={compact ? 'about about--compact' : 'about'}>
      {compact && (
        <header className="sec-head">
          <h1 className="about__title">{tr(ui.about, lang)}</h1>
        </header>
      )}

      <div className="about__intro">
        {!compact && (
          <div className="about__photo">
            <span className="about__tape" aria-hidden="true" />
            <span className="about__sticker">
              {lang === 'ru' ? 'открыта к работе' : 'open to work'} ✦
            </span>
            <div className="about__cat">
              <Mascot variant="sketch" />
            </div>
            <span className="about__photonote">{tr(ui.photo, lang)}</span>
          </div>
        )}

        <div className="about__text">
          {!compact && (
            <>
              <p className="about__hi">{tr(ui.greeting, lang)}</p>
              <h1 className="about__name">{tr(profile.name, lang)}</h1>
              <p className="about__role">{tr(profile.role, lang)}</p>
              <div className="about__pills">
                <span className="about__pill">{tr(profile.location, lang)}</span>
                <span className="about__pill">
                  <span className="dot" aria-hidden="true" />
                  {tr(profile.status, lang)}
                </span>
              </div>
              <p className="about__looking">
                <b>{tr(ui.lookingFor, lang)}</b>
                {tr(profile.lookingFor, lang)}
              </p>
            </>
          )}

          <div className="bio">
            {profile.bio.map((paragraph) => (
              <p key={paragraph.ru}>{tr(paragraph, lang)}</p>
            ))}
          </div>

          <p className="about__stack">
            React 18/19 · TypeScript · Vite · SCSS · Laravel 13 · MySQL 8.4
          </p>

          {!compact && onProjects && onCv && (
            <div className="about__cta">
              <button type="button" className="btn btn--accent" onClick={onProjects}>
                {tr(ui.viewProjects, lang)}
                <Icon name="arrow" size={14} />
              </button>
              <button type="button" className="btn" onClick={onCv}>
                {tr(ui.downloadCv, lang)}
                <Icon name="doc" size={14} />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="about__facts">
        <div className="facts__col">
          <h2 className="kicker">{tr(ui.education, lang)}</h2>
          {education.map((row) => (
            <div className="edu" key={row.school}>
              <span className="edu__school">{row.school}</span>
              <span className="edu__program">{tr(row.program, lang)}</span>
              <span className="edu__years">{tr(row.status, lang)}</span>
            </div>
          ))}
        </div>

        <div className="facts__col">
          <h2 className="kicker">{tr(ui.experience, lang)}</h2>
          {experience.map((row) => (
            <div className="exp" key={row.place.ru}>
              <div className="exp__head">
                <span className="exp__place">{tr(row.place, lang)}</span>
                <span className="exp__period">{row.period}</span>
              </div>
              <div className="exp__role">{tr(row.role, lang)}</div>
              <div className="exp__note">{tr(row.note, lang)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

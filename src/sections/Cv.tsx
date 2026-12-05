import cvPreview from '../assets/cv-preview.webp';
import { Icon } from '../components/Icons';
import { tr, ui, type Lang } from '../content';

export function Cv({ lang }: { lang: Lang }) {
  return (
    <section className="cv">
      <header className="sec-head">
        <h1 className="sec-title">{tr(ui.cv, lang)}</h1>
        <span className="sec-meta">{tr(ui.cvHint, lang)}</span>
      </header>

      <p className="cv__text">{tr(ui.cvText, lang)}</p>

      <div className="cv__paper">
        <img src={cvPreview} alt={tr(ui.cvTitle, lang)} />
      </div>

      <div className="cv__actions">
        <a className="btn btn--accent" href="./cv.pdf" download="osintseva-cv.pdf">
          {tr(ui.cvRequest, lang)}
          <Icon name="doc" size={14} />
        </a>
        <span className="cv__note">PDF · 290 KB · {tr(ui.update, lang)}</span>
      </div>
    </section>
  );
}

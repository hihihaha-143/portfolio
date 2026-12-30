import { useEffect, useRef } from 'react';
import { Icon } from '../components/Icons';
import { tr, ui, type Lang, type Project } from '../content';

export function ProjectCase({
  project,
  lang,
  onClose,
}: {
  project: Project;
  lang: Lang;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'Tab') {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const focusable = Array.from(
          dialog.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <div
      className="modal"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="case"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-title"
      >
        <div className="win__bar win__bar--modal">
          <span className="win__title">
            <Icon name="folder" size={14} />
            {tr(project.title, lang)}
          </span>
          <button
            ref={closeRef}
            type="button"
            className="wbtn wbtn--close"
            onClick={onClose}
            aria-label={tr(ui.close, lang)}
          >
            <Icon name="close" size={12} />
          </button>
        </div>

        <div className="case__body">
          <p className="pcard__kicker">
            {tr(project.kicker, lang)} · {project.year}
          </p>
          <h2 className="case__title" id="case-title">
            {tr(project.title, lang)}
          </h2>
          <p className="case__tagline">{tr(project.tagline, lang)}</p>

          {project.result && (
            <p className="case__result">
              <span className="dot" aria-hidden="true" />
              {tr(project.result, lang)}
            </p>
          )}

          {project.image && (
            <div className="case__shot">
              <img
                src={project.image}
                alt={project.imageAlt ? tr(project.imageAlt, lang) : ''}
                style={{ objectPosition: project.imagePos === 'center' ? 'center' : 'top center' }}
              />
            </div>
          )}

          <div className="case__meta">
            <div>
              <span>{tr(ui.role, lang)}</span>
              <b>{tr(project.role, lang)}</b>
            </div>
            {project.stack.length > 0 && (
              <div>
                <span>{tr(ui.stackLabel, lang)}</span>
                <b>{project.stack.join(' · ')}</b>
              </div>
            )}
          </div>

          <h3 className="kicker case__h">{tr(ui.whatIDid, lang)}</h3>
          <ul className="case__list">
            {project.bullets.map((bullet) => (
              <li key={bullet.ru}>{tr(bullet, lang)}</li>
            ))}
          </ul>

          {project.links.length > 0 && (
            <div className="case__links">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  className="btn btn--accent"
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {tr(link.label, lang)}
                  <Icon name="arrowUp" size={14} />
                </a>
              ))}
              {project.links[0]?.note && (
                <span className="case__note">{tr(project.links[0].note, lang)}</span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

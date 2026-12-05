import type { Lang } from '../content';

export function LangSwitch({
  lang,
  onChange,
}: {
  lang: Lang;
  onChange: (lang: Lang) => void;
}) {
  return (
    <div className="lang" role="group" aria-label="Language / Язык">
      <button
        type="button"
        className={lang === 'ru' ? 'on' : undefined}
        onClick={() => onChange('ru')}
        aria-pressed={lang === 'ru'}
      >
        RU
      </button>
      <span aria-hidden="true">/</span>
      <button
        type="button"
        className={lang === 'en' ? 'on' : undefined}
        onClick={() => onChange('en')}
        aria-pressed={lang === 'en'}
      >
        EN
      </button>
    </div>
  );
}

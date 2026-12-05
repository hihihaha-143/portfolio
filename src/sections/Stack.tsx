import { stackGroups, tr, ui, type Lang } from '../content';

export function Stack({ lang }: { lang: Lang }) {
  return (
    <section className="stack">
      <header className="sec-head">
        <h1 className="sec-title">{tr(ui.stack, lang)}</h1>
        <span className="sec-meta">react · ts · laravel · mysql</span>
      </header>

      <div className="sgroups">
        {stackGroups.map((group) => (
          <div className="sgroup" key={group.title.ru}>
            <h2 className="kicker">{tr(group.title, lang)}</h2>
            <div className="chips">
              {group.items.map((item) => {
                const core =
                  item === 'React 18/19' || item === 'TypeScript' || item === 'Laravel 13';
                return (
                  <span className={core ? 'chip chip--core' : 'chip'} key={item}>
                    {item}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <p className="stack__note">
        {lang === 'ru'
          ? 'Стек — то, что реально в проектах выше, а не список из вакансии. Новое добираю по задаче.'
          : 'This is the stack behind the projects above, not a job-ad list. I pick up new tools per task.'}
      </p>
    </section>
  );
}

import { useCallback, useEffect, useState } from 'react';
import { Desktop } from './components/Desktop';
import { Mobile } from './components/Mobile';
import { ProjectCase } from './sections/ProjectCase';
import type { Lang, Project } from './content';

const MOBILE_QUERY = '(max-width: 899px)';

function getInitialLang(): Lang {
  const saved = window.localStorage.getItem('susa-lang');
  if (saved === 'ru' || saved === 'en') return saved;
  return window.navigator.language.toLowerCase().startsWith('ru') ? 'ru' : 'en';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [project, setProject] = useState<Project | null>(null);
  const [mobile, setMobile] = useState(() => window.matchMedia(MOBILE_QUERY).matches);
  const closeProject = useCallback(() => setProject(null), []);

  useEffect(() => {
    const query = window.matchMedia(MOBILE_QUERY);
    const onChange = (event: MediaQueryListEvent) => setMobile(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    window.localStorage.setItem('susa-lang', lang);
    document.documentElement.lang = lang;
    document.title =
      lang === 'ru'
        ? 'Ксения Осинцева (susa) — fullstack-разработчик'
        : 'Ksenia Osintseva (susa) — fullstack developer';
  }, [lang]);

  return (
    <>
      {mobile ? (
        <Mobile lang={lang} onLang={setLang} onOpenCase={setProject} />
      ) : (
        <Desktop lang={lang} onLang={setLang} onOpenCase={setProject} />
      )}

      {project && (
        <ProjectCase project={project} lang={lang} onClose={closeProject} />
      )}
    </>
  );
}

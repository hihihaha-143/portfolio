import { Icon } from '../components/Icons';
import { projects, tr, ui, type Lang, type Project } from '../content';

export function ProjectCard({
  project,
  lang,
  onOpen,
}: {
  project: Project;
  lang: Lang;
  onOpen: (project: Project) => void;
}) {
  const slot = project.kind === 'slot';

  return (
    <article className={slot ? 'pcard pcard--slot' : 'pcard'}>
      <button
        type="button"
        className="pcard__hit"
        onClick={() => onOpen(project)}
        aria-label={`${tr(project.title, lang)} — ${tr(project.tagline, lang)}`}
      >
        <span className="pcard__shot">
          {project.image ? (
            <img
              src={project.image}
              alt={project.imageAlt ? tr(project.imageAlt, lang) : ''}
              loading="lazy"
            />
          ) : (
            <span className="pcard__slotart" aria-hidden="true">
              <Icon name="plus" size={30} />
              <span>free slot</span>
            </span>
          )}
          <span className="pcard__badge">{project.year}</span>
        </span>

        <span className="pcard__body">
          <span className="pcard__kicker">{tr(project.kicker, lang)}</span>
          <span className="pcard__title">{tr(project.title, lang)}</span>
          <span className="pcard__tag">{tr(project.tagline, lang)}</span>
          {project.stack.length > 0 && (
            <span className="pcard__tags">
              {project.stack.slice(0, 4).map((tech) => (
                <span className="tag" key={tech}>
                  {tech}
                </span>
              ))}
            </span>
          )}
          <span className="pcard__go">
            {slot ? tr(ui.slotCta, lang) : tr(ui.openCase, lang)}
            <Icon name="arrow" size={14} />
          </span>
        </span>
      </button>
    </article>
  );
}

export function Projects({
  lang,
  onOpen,
}: {
  lang: Lang;
  onOpen: (project: Project) => void;
}) {
  return (
    <section className="projects">
      <header className="sec-head">
        <h1 className="sec-title">{tr(ui.projects, lang)}</h1>
        <span className="sec-meta">{tr(ui.projectsCount, lang)}</span>
      </header>

      <div className="pgrid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} lang={lang} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}

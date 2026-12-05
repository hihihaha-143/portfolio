import { Icon } from '../components/Icons';
import { contacts, tr, ui, type Lang } from '../content';

export function Contact({ lang }: { lang: Lang }) {
  return (
    <section className="contact">
      <header className="sec-head">
        <h1 className="sec-title">{tr(ui.contact, lang)}</h1>
        <span className="sec-meta">e-mail · tg · github</span>
      </header>

      <p className="contact__note">{tr(ui.contactNote, lang)}</p>

      <div className="crow-list">
        {contacts.map((contact) => {
          const inner = (
            <>
              <span className="crow__icon">
                <Icon name={contact.icon} size={18} />
              </span>
              <span className="crow__label">{contact.label}</span>
              <span className="crow__value">{contact.value}</span>
              <span className="crow__end">
                {contact.href ? <Icon name="arrowUp" size={16} /> : null}
              </span>
            </>
          );

          return contact.href ? (
            <a
              className="crow"
              href={contact.href}
              target="_blank"
              rel="noreferrer noopener"
              key={contact.id}
            >
              {inner}
            </a>
          ) : (
            <div className="crow crow--soon" key={contact.id} aria-disabled="true">
              {inner}
            </div>
          );
        })}
      </div>

      <a
        className="btn btn--accent contact__cta"
        href="https://t.me/susa1206"
        target="_blank"
        rel="noreferrer noopener"
      >
        {tr(ui.writeTg, lang)}
        <Icon name="arrowUp" size={14} />
      </a>
    </section>
  );
}

import { Icon, type IconName } from './Icons';

export type FolderKind = 'about' | 'projects' | 'stack' | 'contact' | 'cv' | 'github';

const GLYPHS: Record<FolderKind, IconName> = {
  about: 'user',
  projects: 'folder',
  stack: 'layers',
  contact: 'mail',
  cv: 'doc',
  github: 'github',
};

/** A paper folder that carries the icon of the window it opens. */
export function FolderIcon({ kind }: { kind: FolderKind }) {
  return (
    <span className={`folder-art folder-art--${kind}`} aria-hidden="true">
      <span className="folder-art__paper" />
      <span className="folder-art__glyph">
        <Icon name={GLYPHS[kind]} size={23} />
      </span>
    </span>
  );
}

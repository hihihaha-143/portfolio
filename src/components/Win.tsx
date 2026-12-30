import { useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import { Icon, type IconName } from './Icons';
import { tr, ui, type Lang } from '../content';

export function Win({
  title,
  icon,
  lang,
  className,
  maximized,
  onClose,
  onMinimize,
  onToggleMax,
  children,
}: {
  title: string;
  icon: IconName;
  lang: Lang;
  className: string;
  maximized: boolean;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMax: () => void;
  children: ReactNode;
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    px: number;
    py: number;
    ox: number;
    oy: number;
    maxX: number;
    maxY: number;
  } | null>(null);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (maximized || event.button !== 0) return;
    if ((event.target as HTMLElement).closest('.wbtn')) return;
    if (window.matchMedia('(max-width: 899px)').matches) return;

    const box = boxRef.current;
    const stage = box?.parentElement;
    if (!box || !stage) return;

    const boxRect = box.getBoundingClientRect();
    const stageRect = stage.getBoundingClientRect();
    dragRef.current = {
      px: event.clientX,
      py: event.clientY,
      ox: offset.x,
      oy: offset.y,
      maxX: Math.max(0, (stageRect.width - boxRect.width) / 2),
      maxY: Math.max(0, (stageRect.height - boxRect.height) / 2),
    };
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const x = drag.ox + event.clientX - drag.px;
    const y = drag.oy + event.clientY - drag.py;
    setOffset({
      x: Math.min(drag.maxX, Math.max(-drag.maxX, x)),
      y: Math.min(drag.maxY, Math.max(-drag.maxY, y)),
    });
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    dragRef.current = null;
    setDragging(false);
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      /* pointer capture may already be gone */
    }
  };

  return (
    <div
      ref={boxRef}
      className={`win ${className}${maximized ? ' win--max' : ''}${dragging ? ' is-dragging' : ''}`}
      style={{ '--dx': `${offset.x}px`, '--dy': `${offset.y}px` } as CSSProperties}
      role="dialog"
      aria-label={title}
    >
      <div
        className="win__bar"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={onToggleMax}
      >
        <span className="win__title">
          <Icon name={icon} size={14} />
          <span>{title}</span>
        </span>
        <span className="win__ctrls">
          <button
            type="button"
            className="wbtn"
            onClick={onMinimize}
            aria-label={tr(ui.minimize, lang)}
          >
            <Icon name="minus" size={11} />
          </button>
          <button
            type="button"
            className="wbtn"
            onClick={onToggleMax}
            aria-label={tr(ui.maximize, lang)}
          >
            <Icon name="square" size={10} />
          </button>
          <button
            type="button"
            className="wbtn wbtn--close"
            onClick={onClose}
            aria-label={tr(ui.close, lang)}
          >
            <Icon name="close" size={11} />
          </button>
        </span>
      </div>

      <div className="win__menu" aria-hidden="true">
        {ui.menu.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>

      <div className="win__body">{children}</div>
    </div>
  );
}

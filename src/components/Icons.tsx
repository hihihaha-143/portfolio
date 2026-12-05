import type { ReactNode } from 'react';

export type IconName =
  | 'user'
  | 'folder'
  | 'layers'
  | 'mail'
  | 'doc'
  | 'github'
  | 'telegram'
  | 'hh'
  | 'vk'
  | 'max'
  | 'arrow'
  | 'arrowUp'
  | 'close'
  | 'minus'
  | 'square'
  | 'plus'
  | 'star'
  | 'heart'
  | 'flower';

const shapes: Record<IconName, ReactNode> = {
  user: (
    <>
      <circle cx="12" cy="8.5" r="3.6" />
      <path d="M4.6 20.2c.6-3.7 3.6-6 7.4-6s6.8 2.3 7.4 6" />
    </>
  ),
  folder: (
    <path d="M3.2 6.2h6.1l2 2.3h9.5v10.2a1.6 1.6 0 0 1-1.6 1.6H4.8a1.6 1.6 0 0 1-1.6-1.6Z" />
  ),
  layers: (
    <>
      <path d="m12 3.4 8.3 4.2L12 11.8 3.7 7.6Z" />
      <path d="m4 12 8 4 8-4" />
      <path d="m4 16.4 8 4 8-4" />
    </>
  ),
  mail: (
    <>
      <rect x="3.2" y="5.6" width="17.6" height="12.8" rx="1.2" />
      <path d="m3.6 7 8.4 6 8.4-6" />
    </>
  ),
  doc: (
    <>
      <path d="M6.2 3.4h7.3l4.3 4.3v12.9H6.2Z" />
      <path d="M13.3 3.6v4.4h4.4M9 12h6M9 15.4h6M9 18.8h3.6" />
    </>
  ),
  github: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12 .8A11.2 11.2 0 0 0 .8 12c0 5 3.2 9.2 7.7 10.7.6.1.8-.2.8-.5v-2c-3.1.7-3.8-1.4-3.8-1.4-.5-1.3-1.3-1.6-1.3-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.7 1.2 3.3.9.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.2-5.1-5.5 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3 1.2a10.5 10.5 0 0 1 5.5 0c2.1-1.5 3-1.2 3-1.2.6 1.5.2 2.6.1 2.9.7.8 1.1 1.8 1.1 3 0 4.3-2.6 5.2-5.1 5.5.4.4.8 1.1.8 2.1v3.1c0 .3.2.6.8.5A11.2 11.2 0 0 0 23.2 12 11.2 11.2 0 0 0 12 .8Z"
    />
  ),
  telegram: (
    <path
      fill="currentColor"
      stroke="none"
      d="M21.6 4.2 2.5 11.6c-1 .4-1 1 .1 1.3l4.8 1.5 1.9 5.9c.2.7.4.9.9.9.4 0 .6-.2.9-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.5c.3-1.2-.4-1.7-1.3-1.2Zm-3.4 4.1-6.3 5.7-.2 2.9-1.3-4.1 7.8-4.5Z"
    />
  ),
  hh: (
    <>
      <rect x="2.6" y="3.4" width="18.8" height="17.2" rx="1.4" />
      <path d="M7 8v8.2M7 12.6c.5-1.5 1.4-2.2 2.6-2.2 1.4 0 2.1.9 2.1 2.6v3.2M15.2 8v8.2M15.2 12.6c.5-1.5 1.4-2.2 2.6-2.2 1.4 0 2.1.9 2.1 2.6v3.2" />
    </>
  ),
  vk: (
    <>
      <rect x="2.6" y="3.4" width="18.8" height="17.2" rx="1.4" />
      <path d="M6.4 9.2c.5 3.2 2.1 5.2 4.6 5.2V9.2M11 9.2v2.7c1.5 0 2.6-1.3 3-2.7M11 11.9c1.6.2 2.8 1.3 3.4 2.5M16 9.2c.3 2 .9 3.5 1.7 4.6" />
    </>
  ),
  max: (
    <>
      <rect x="2.6" y="3.4" width="18.8" height="17.2" rx="1.4" />
      <path d="M6.2 16V8l2.7 4.3L11.6 8v8M15 16V8.6c0 2.7.4 5 2.9 7.4M17.9 8.6c0 2.7-.4 5-2.9 7.4" />
    </>
  ),
  arrow: <path d="M3.4 12h16.4M14 6.2l5.8 5.8-5.8 5.8" />,
  arrowUp: <path d="M6.4 17.6 17.6 6.4M8.6 6.4h9v9" />,
  close: <path d="M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />,
  minus: <path d="M4.8 12h14.4" />,
  square: <rect x="5.2" y="5.2" width="13.6" height="13.6" />,
  plus: <path d="M12 4.8v14.4M4.8 12h14.4" />,
  star: <path d="M12 3.2 13.9 10l6.9 2-6.9 2-1.9 6.8L10.1 14l-6.9-2 6.9-2Z" />,
  heart: <path d="M12 20.2c-1.6-1.4-8-5.6-8-10.2a4.2 4.2 0 0 1 8-1.9 4.2 4.2 0 0 1 8 1.9c0 4.6-6.4 8.8-8 10.2Z" />,
  flower: (
    <>
      <circle cx="12" cy="6.4" r="2.6" />
      <circle cx="12" cy="17.6" r="2.6" />
      <circle cx="6.4" cy="12" r="2.6" />
      <circle cx="17.6" cy="12" r="2.6" />
      <circle cx="12" cy="12" r="2" />
    </>
  ),
};

export function Icon({
  name,
  size = 24,
  className,
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
    >
      {shapes[name]}
    </svg>
  );
}

import catLogo from '../assets/cat-logo.png';
import catSketch from '../assets/cat-sketch.png';

/**
 * The user's own cat artwork: a flat logo mark (small sizes, UI chrome)
 * and a scanned ink sketch (big avatar, matches the hand-drawn references).
 */
export function Mascot({
  variant = 'logo',
  className,
}: {
  variant?: 'logo' | 'sketch';
  className?: string;
}) {
  const classes = ['mascot'];
  if (variant === 'sketch') classes.push('mascot--sketch');
  if (className) classes.push(className);

  return (
    <img
      className={classes.join(' ')}
      src={variant === 'sketch' ? catSketch : catLogo}
      alt=""
      aria-hidden="true"
      draggable={false}
    />
  );
}

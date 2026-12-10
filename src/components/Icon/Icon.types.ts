import { HTMLAttributes } from 'react';

/** sm 16px, md 20px, lg 24px (Figma "Size") */
export type IconSize = 'sm' | 'md' | 'lg';

export interface IconProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'color'> {
  /**
   * Icon size: sm 16px, md 20px, lg 24px. Each size is its own drawing.
   * @default 'md'
   */
  size?: IconSize;

  /**
   * Icon color, e.g. 'var(--content-link)'. Without it the icon uses the
   * surrounding text color (currentColor).
   */
  color?: string;

  /**
   * Accessible name. Without it the icon is decorative and hidden from
   * screen readers.
   */
  label?: string;

  /**
   * Additional CSS classes
   */
  className?: string;
}

import { InputHTMLAttributes } from 'react';

export interface SearchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /**
   * Placeholder, also used as the accessible name when `aria-label` isn't set
   * @default 'Search'
   */
  placeholder?: string;

  /**
   * Focuses the field on Ctrl+K (Cmd+K on Mac) and shows the hint
   * @default true
   */
  shortcut?: boolean;

  /**
   * Additional CSS classes for the wrapper
   */
  className?: string;
}

import { HTMLAttributes, ReactNode } from 'react';

export interface SystemHeaderProps
  extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /**
   * System name
   */
  name: ReactNode;

  /**
   * Thumbnail image source (shown at 48×48). Hidden when not set.
   */
  thumbnailSrc?: string;

  /**
   * Middle slot, usually a Search
   */
  search?: ReactNode;

  /**
   * Right slot, usually Buttons
   */
  actions?: ReactNode;

  /**
   * Additional CSS classes
   */
  className?: string;
}

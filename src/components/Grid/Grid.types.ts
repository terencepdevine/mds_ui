import { HTMLAttributes, ReactNode } from 'react';

export interface GridProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Grid items. Each takes one column.
   */
  children?: ReactNode;

  /**
   * Additional CSS classes
   */
  className?: string;
}

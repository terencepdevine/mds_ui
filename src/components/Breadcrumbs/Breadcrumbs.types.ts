import { HTMLAttributes, ReactNode } from 'react';

export interface BreadcrumbItem {
  /**
   * Item text
   */
  label: ReactNode;

  /**
   * Link destination, rendered through the app's LinkProvider. Ignored on
   * the last item, which is the current page.
   */
  href?: string;
}

export interface BreadcrumbsProps extends HTMLAttributes<HTMLElement> {
  /**
   * Trail from the top level down to the current page. The last item is the
   * current page (Figma "State=Disabled").
   */
  items: BreadcrumbItem[];

  /**
   * Accessible name of the navigation
   * @default 'Breadcrumb'
   */
  label?: string;

  /**
   * Additional CSS classes
   */
  className?: string;
}

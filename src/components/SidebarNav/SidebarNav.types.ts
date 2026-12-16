import { HTMLAttributes, LiHTMLAttributes, ReactNode } from 'react';

export interface SidebarNavProps extends HTMLAttributes<HTMLElement> {
  /**
   * SidebarNavSection elements
   */
  children: ReactNode;

  /**
   * Accessible name of the navigation
   * @default 'Sidebar'
   */
  label?: string;

  /**
   * Additional CSS classes
   */
  className?: string;
}

export interface SidebarNavBranchProps
  extends Omit<LiHTMLAttributes<HTMLLIElement>, 'children'> {
  /**
   * Row text
   */
  label: ReactNode;

  /**
   * Link destination for the label. Without it the label toggles the row.
   */
  href?: string;

  /**
   * Icon before the label, in a 20×20 slot. Icons that use `currentColor`
   * follow the label color.
   */
  icon?: ReactNode;

  /**
   * Nested rows, shown when open. A chevron toggle appears when set.
   */
  children?: ReactNode;

  /**
   * Controlled open state
   */
  open?: boolean;

  /**
   * Initial open state when uncontrolled
   * @default false
   */
  defaultOpen?: boolean;

  /**
   * Called when the open state changes
   */
  onOpenChange?: (open: boolean) => void;

  /**
   * Additional CSS classes
   */
  className?: string;
}

/** Top level: a section such as Races or Roles */
export type SidebarNavSectionProps = SidebarNavBranchProps;

/** Second level: an entry such as a race, which can hold sub items */
export interface SidebarNavItemProps extends SidebarNavBranchProps {
  /**
   * Marks the current page
   * @default false
   */
  active?: boolean;
}

/** Third level: a link such as a subrace */
export interface SidebarNavSubItemProps
  extends Omit<LiHTMLAttributes<HTMLLIElement>, 'children'> {
  /**
   * Link destination
   */
  href: string;

  /**
   * Link text
   */
  children: ReactNode;

  /**
   * Marks the current page
   * @default false
   */
  active?: boolean;

  /**
   * Additional CSS classes
   */
  className?: string;
}

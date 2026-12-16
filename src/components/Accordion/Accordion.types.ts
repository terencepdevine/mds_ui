import { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

export interface AccordionProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /**
   * Heading in the trigger
   */
  heading: ReactNode;

  /**
   * Small italic line above the heading
   */
  subheading?: ReactNode;

  /**
   * Icon before the headings, shown in a 24×24 slot in the link color.
   * Icons that use `currentColor` take that color.
   */
  icon?: ReactNode;

  /**
   * Content shown when open, usually AccordionItem elements
   */
  children: ReactNode;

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
   * Called when the trigger toggles the open state
   */
  onOpenChange?: (open: boolean) => void;

  /**
   * Additional CSS classes
   */
  className?: string;
}

export interface AccordionItemProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> {
  /**
   * Link destination, rendered through the app's LinkProvider
   */
  href: string;

  /**
   * Icon before the label, in the link color
   */
  icon?: ReactNode;

  /**
   * Item label
   */
  children: ReactNode;

  /**
   * Additional CSS classes
   */
  className?: string;
}

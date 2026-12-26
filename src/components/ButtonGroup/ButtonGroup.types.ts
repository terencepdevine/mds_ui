import { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

/** The Figma "Size" values: sm (Text/XS) and lg (Text/M) */
export type ButtonGroupSize = 'sm' | 'lg';

export interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Size of every item in the group (Figma "Size")
   * @default 'sm'
   */
  size?: ButtonGroupSize;

  /**
   * The buttons, as ButtonGroupItem elements. Each one after the first gets
   * a divider before it.
   */
  children: ReactNode;

  /**
   * Additional CSS classes
   */
  className?: string;
}

export interface ButtonGroupItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Button label (Figma "Text")
   */
  children: ReactNode;

  /**
   * Renders the item as a link to this address, through the app's
   * LinkProvider. A disabled link renders as a disabled button.
   */
  href?: string;

  /**
   * Icon before the label, shown in a 16×16 slot in the link color, e.g.
   * `<IconPlay size="sm" />`
   */
  leadingIcon?: ReactNode;

  /**
   * Icon after the label, shown in a 16×16 slot in the link color
   */
  trailingIcon?: ReactNode;

  /**
   * Additional CSS classes
   */
  className?: string;
}

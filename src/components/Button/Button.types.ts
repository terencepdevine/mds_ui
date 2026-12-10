import { ButtonHTMLAttributes, ReactNode } from 'react';

/** The Figma "Type" values: Primary, Secondary, Tertiary, Danger */
export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'danger';
export type ButtonSize = 'l' | 's';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Visual style (Figma "Type"). `danger` is for destructive actions such as
   * Remove and Delete.
   * @default 'primary'
   */
  variant?: ButtonVariant;

  /**
   * Size (Figma "Size")
   * @default 'l'
   */
  size?: ButtonSize;

  /**
   * Button label
   */
  children: ReactNode;

  /**
   * Renders the button as a link to this address, through the app's
   * LinkProvider. A disabled or loading link renders as a disabled button.
   */
  href?: string;

  /**
   * Shows a spinner in place of the content and disables the button.
   * The button keeps its width.
   * @default false
   */
  loading?: boolean;

  /**
   * Stretches the button to its container's width
   * @default false
   */
  fullWidth?: boolean;

  /**
   * Icon before the label, shown in a 20×20 slot. Icons that use
   * `currentColor` take the label color.
   */
  leadingIcon?: ReactNode;

  /**
   * Icon after the label, shown in a 20×20 slot
   */
  trailingIcon?: ReactNode;

  /**
   * Additional CSS classes
   */
  className?: string;
}

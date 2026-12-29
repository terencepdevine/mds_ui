import { HTMLAttributes, ReactNode } from 'react';

export interface ComboboxOption {
  /**
   * Unique value, reported through `onValueChange`
   */
  value: string;

  /**
   * Name shown in the list and on the selected chip
   */
  label: string;

  /**
   * Optional second line in the list
   */
  description?: ReactNode;

  /**
   * Shows the option but stops it from being picked
   * @default false
   */
  disabled?: boolean;
}

export interface ComboboxProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'onChange'> {
  /**
   * Options to pick from
   */
  options: ComboboxOption[];

  /**
   * Selected values (controlled)
   */
  value?: string[];

  /**
   * Initially selected values when uncontrolled
   * @default []
   */
  defaultValue?: string[];

  /**
   * Called with the new selection when an option is picked or removed
   */
  onValueChange?: (value: string[]) => void;

  /**
   * Label above the field, linked to it as its accessible name
   */
  label?: ReactNode;

  /**
   * Secondary text under the field, linked to it as its description
   */
  description?: ReactNode;

  /**
   * Marks the field as required: an asterisk after the label and
   * aria-required on the field
   * @default false
   */
  required?: boolean;

  /**
   * Shown when nothing is selected. Without `label` or `aria-label` it's
   * also the accessible name.
   * @default 'Select options'
   */
  placeholder?: string;

  /**
   * Controlled open state of the list
   */
  open?: boolean;

  /**
   * Initial open state when uncontrolled
   * @default false
   */
  defaultOpen?: boolean;

  /**
   * Called when the list opens or closes
   */
  onOpenChange?: (open: boolean) => void;

  /**
   * Disables the whole field
   * @default false
   */
  disabled?: boolean;

  /**
   * Additional CSS classes
   */
  className?: string;
}

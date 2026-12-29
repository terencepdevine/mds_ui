import type { IconProps } from '../Icon/Icon.types';
import {
  AnchorHTMLAttributes,
  ComponentType,
  HTMLAttributes,
  LiHTMLAttributes,
  MouseEventHandler,
  ReactNode,
} from 'react';

export interface AppHeaderProps extends HTMLAttributes<HTMLElement> {
  /**
   * Shown at the top, usually an AppHeaderLogo
   */
  logo?: ReactNode;

  /**
   * Main navigation, as AppHeaderItem elements
   */
  children?: ReactNode;

  /**
   * Items pinned to the bottom, as AppHeaderItem and AppHeaderUser elements
   */
  secondary?: ReactNode;

  /**
   * Accessible name of the main navigation
   * @default 'Main'
   */
  navLabel?: string;

  /**
   * Additional CSS classes
   */
  className?: string;
}

export interface AppHeaderLogoProps
  extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /**
   * Link destination
   */
  href: string;

  /**
   * Wordmark under the icon
   * @default 'MOD20'
   */
  label?: ReactNode;

  /**
   * Additional CSS classes
   */
  className?: string;
}

export interface AppHeaderItemProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> {
  /**
   * Link destination
   */
  href: string;

  /**
   * Icon component, e.g. IconBookmark. The item renders it at md (20px) in
   * the mobile bar and lg (24px) in the desktop rail, in the link color.
   */
  icon: ComponentType<IconProps>;

  /**
   * Text under the icon
   */
  label: ReactNode;

  /**
   * Marks the item for the current section
   * @default false
   */
  active?: boolean;

  /**
   * Additional CSS classes
   */
  className?: string;
}

export interface AppHeaderUserProps
  extends Omit<LiHTMLAttributes<HTMLLIElement>, 'children'> {
  /**
   * User thumbnail image source
   */
  src: string;

  /**
   * Accessible name of the menu button
   * @default 'Account menu'
   */
  label?: string;

  /**
   * Menu entries, as AppHeaderMenuItem elements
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
   * Called when the menu opens or closes
   */
  onOpenChange?: (open: boolean) => void;

  /**
   * Additional CSS classes
   */
  className?: string;
}

export interface AppHeaderMenuItemProps {
  /**
   * Icon image source (20×20), e.g. iconAccount
   */
  icon: string;

  /**
   * Item text
   */
  children: ReactNode;

  /**
   * Link destination. Without it the item renders as a button.
   */
  href?: string;

  /**
   * Called on click. The menu closes afterwards.
   */
  onClick?: MouseEventHandler<HTMLElement>;

  /**
   * Additional CSS classes
   */
  className?: string;
}

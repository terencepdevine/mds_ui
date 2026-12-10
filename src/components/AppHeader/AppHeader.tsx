import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { cn } from "../../utils/cn";
import { useLinkComponent } from "../../utils/link";
import mod20Icon from "../../assets/icons/mod20.svg";
import type {
  AppHeaderItemProps,
  AppHeaderLogoProps,
  AppHeaderMenuItemProps,
  AppHeaderProps,
  AppHeaderUserProps,
} from "./AppHeader.types";
import "./AppHeader.scss";

const CloseMenuContext = createContext<() => void>(() => {});

// Links render through the app's LinkProvider (a plain `a` without one)
export const AppHeader = React.forwardRef<HTMLElement, AppHeaderProps>(
  ({ logo, children, secondary, navLabel = "Main", className, ...props }, ref) => (
    <header ref={ref} className={cn("app-header", className)} {...props}>
      <div className="app-header__primary">
        {logo}
        <nav aria-label={navLabel}>
          <ul className="app-header__list">{children}</ul>
        </nav>
      </div>
      {secondary && <ul className="app-header__list">{secondary}</ul>}
    </header>
  ),
);

AppHeader.displayName = "AppHeader";

export const AppHeaderLogo = React.forwardRef<HTMLAnchorElement, AppHeaderLogoProps>(
  ({ href, label = "MOD20", className, ...props }, ref) => {
    const Link = useLinkComponent();

    return (
      <Link
        ref={ref}
        href={href}
        className={cn("app-header-logo", className)}
        {...props}
      >
        <img
          className="app-header-logo__icon"
          src={mod20Icon}
          width={27}
          height={32}
          alt=""
          aria-hidden="true"
        />
        <span className="app-header-logo__text">{label}</span>
      </Link>
    );
  },
);

AppHeaderLogo.displayName = "AppHeaderLogo";

export const AppHeaderItem = React.forwardRef<HTMLAnchorElement, AppHeaderItemProps>(
  ({ href, icon, label, active = false, className, ...props }, ref) => {
    const Link = useLinkComponent();

    return (
      <li className="app-header-item">
        <Link
          ref={ref}
          href={href}
          className={cn(
            "app-header-item__link",
            active && "app-header-item__link--active",
            className,
          )}
          aria-current={active ? "page" : undefined}
          {...props}
        >
          <img
            className="app-header-item__icon"
            src={icon}
            width={24}
            height={24}
            alt=""
            aria-hidden="true"
          />
          <span className="app-header-item__label">{label}</span>
        </Link>
      </li>
    );
  },
);

AppHeaderItem.displayName = "AppHeaderItem";

export const AppHeaderUser = React.forwardRef<HTMLLIElement, AppHeaderUserProps>(
  (
    {
      src,
      label = "Account menu",
      children,
      open: openProp,
      defaultOpen = false,
      onOpenChange,
      className,
      ...props
    },
    ref,
  ) => {
    const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
    const isControlled = openProp !== undefined;
    const open = isControlled ? openProp : uncontrolledOpen;

    const menuId = useId();
    const wrapperRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);

    const setOpen = useCallback(
      (next: boolean) => {
        if (!isControlled) setUncontrolledOpen(next);
        onOpenChange?.(next);
      },
      [isControlled, onOpenChange],
    );

    const close = useCallback(() => setOpen(false), [setOpen]);

    // Close on a click outside the menu, or on Escape (focus returns to the
    // button so keyboard users stay in place)
    useEffect(() => {
      if (!open) return;

      const handlePointerDown = (event: MouseEvent) => {
        if (!wrapperRef.current?.contains(event.target as Node)) close();
      };
      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          close();
          triggerRef.current?.focus();
        }
      };

      document.addEventListener("mousedown", handlePointerDown);
      document.addEventListener("keydown", handleKeyDown);
      return () => {
        document.removeEventListener("mousedown", handlePointerDown);
        document.removeEventListener("keydown", handleKeyDown);
      };
    }, [open, close]);

    return (
      <li ref={ref} className={cn("app-header-user", className)} {...props}>
        <div ref={wrapperRef} className="app-header-user__wrapper">
          <button
            ref={triggerRef}
            type="button"
            className="app-header-user__trigger"
            aria-label={label}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen(!open)}
          >
            <img className="app-header-user__image" src={src} alt="" />
          </button>
          <ul id={menuId} className="app-header-user__menu" hidden={!open}>
            <CloseMenuContext.Provider value={close}>
              {children}
            </CloseMenuContext.Provider>
          </ul>
        </div>
      </li>
    );
  },
);

AppHeaderUser.displayName = "AppHeaderUser";

export const AppHeaderMenuItem: React.FC<AppHeaderMenuItemProps> = ({
  icon,
  children,
  href,
  onClick,
  className,
}) => {
  const Link = useLinkComponent();
  const closeMenu = useContext(CloseMenuContext);

  const handleClick: React.MouseEventHandler<HTMLElement> = (event) => {
    onClick?.(event);
    closeMenu();
  };

  const content = (
    <>
      <img
        className="app-header-menu-item__icon"
        src={icon}
        width={20}
        height={20}
        alt=""
        aria-hidden="true"
      />
      <span>{children}</span>
    </>
  );

  return (
    <li className={cn("app-header-menu-item", className)}>
      {href ? (
        <Link href={href} className="app-header-menu-item__action" onClick={handleClick}>
          {content}
        </Link>
      ) : (
        <button type="button" className="app-header-menu-item__action" onClick={handleClick}>
          {content}
        </button>
      )}
    </li>
  );
};

AppHeaderMenuItem.displayName = "AppHeaderMenuItem";

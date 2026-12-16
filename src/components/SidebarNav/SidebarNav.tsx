import React, { useId } from "react";
import { cn } from "../../utils/cn";
import { useLinkComponent } from "../../utils/linkContext";
import { useDisclosure } from "../../utils/useDisclosure";
import type {
  SidebarNavItemProps,
  SidebarNavProps,
  SidebarNavSectionProps,
  SidebarNavSubItemProps,
} from "./SidebarNav.types";
import "./SidebarNav.scss";

export const SidebarNav = React.forwardRef<HTMLElement, SidebarNavProps>(
  ({ children, label = "Sidebar", className, ...props }, ref) => (
    <nav ref={ref} aria-label={label} className={cn("sidebar-nav", className)} {...props}>
      <ul className="sidebar-nav__list">{children}</ul>
    </nav>
  ),
);

SidebarNav.displayName = "SidebarNav";

interface BranchProps extends SidebarNavItemProps {
  /** BEM block: "sidebar-nav-section" (level 1) or "sidebar-nav-item" (level 2) */
  block: string;
}

// A row that links and/or toggles a nested list. Shared by sections and items.
const Branch = React.forwardRef<HTMLLIElement, BranchProps>(
  (
    {
      block,
      label,
      href,
      icon,
      children,
      active = false,
      open: openProp,
      defaultOpen = false,
      onOpenChange,
      className,
      ...props
    },
    ref,
  ) => {
    const Link = useLinkComponent();
    const { isOpen, setOpen } = useDisclosure(openProp, defaultOpen, onOpenChange);
    const contentId = `${useId()}-content`;
    const hasChildren = React.Children.count(children) > 0;
    const toggleLabel =
      typeof label === "string" ? `${isOpen ? "Hide" : "Show"} ${label}` : undefined;

    const chevron = <span className={`${block}__chevron`} aria-hidden="true" />;
    const labelContent = (
      <>
        {icon && <span className={`${block}__icon`}>{icon}</span>}
        <span className={`${block}__text`}>{label}</span>
      </>
    );

    return (
      <li
        ref={ref}
        className={cn(
          block,
          hasChildren && isOpen && `${block}--open`,
          active && `${block}--active`,
          className,
        )}
        {...props}
      >
        <div className={`${block}__row`}>
          {href ? (
            <>
              <Link
                href={href}
                className={`${block}__label`}
                aria-current={active ? "page" : undefined}
                // Following a link into a closed row also opens it
                onClick={() => hasChildren && !isOpen && setOpen(true)}
              >
                {labelContent}
              </Link>
              {hasChildren && (
                <button
                  type="button"
                  className={`${block}__toggle`}
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  aria-label={toggleLabel}
                  onClick={() => setOpen(!isOpen)}
                >
                  {chevron}
                </button>
              )}
            </>
          ) : (
            <button
              type="button"
              className={`${block}__label`}
              aria-expanded={hasChildren ? isOpen : undefined}
              aria-controls={hasChildren ? contentId : undefined}
              onClick={() => hasChildren && setOpen(!isOpen)}
            >
              {labelContent}
              {hasChildren && chevron}
            </button>
          )}
        </div>
        {hasChildren && (
          // Stays mounted so opening and closing can animate; CSS hides it
          // from keyboard and screen readers while closed
          <div id={contentId} className={`${block}__content`}>
            <ul className={`${block}__panel`}>{children}</ul>
          </div>
        )}
      </li>
    );
  },
);

Branch.displayName = "SidebarNavBranch";

export const SidebarNavSection = React.forwardRef<HTMLLIElement, SidebarNavSectionProps>(
  (props, ref) => <Branch ref={ref} block="sidebar-nav-section" {...props} />,
);

SidebarNavSection.displayName = "SidebarNavSection";

export const SidebarNavItem = React.forwardRef<HTMLLIElement, SidebarNavItemProps>(
  (props, ref) => <Branch ref={ref} block="sidebar-nav-item" {...props} />,
);

SidebarNavItem.displayName = "SidebarNavItem";

export const SidebarNavSubItem = React.forwardRef<HTMLLIElement, SidebarNavSubItemProps>(
  ({ href, children, active = false, className, ...props }, ref) => {
    const Link = useLinkComponent();

    return (
      <li ref={ref} className={cn("sidebar-nav-sub-item", className)} {...props}>
        <Link
          href={href}
          className={cn(
            "sidebar-nav-sub-item__link",
            active && "sidebar-nav-sub-item__link--active",
          )}
          aria-current={active ? "page" : undefined}
        >
          {children}
        </Link>
      </li>
    );
  },
);

SidebarNavSubItem.displayName = "SidebarNavSubItem";

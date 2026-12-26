import React from "react";
import { cn } from "../../utils/cn";
import { useLinkComponent } from "../../utils/linkContext";
import { ButtonGroupContext, useButtonGroupSize } from "./buttonGroupContext";
import type { ButtonGroupItemProps, ButtonGroupProps } from "./ButtonGroup.types";
import "./ButtonGroup.scss";

export const ButtonGroup = React.forwardRef<HTMLDivElement, ButtonGroupProps>(
  ({ size = "sm", children, className, ...props }, ref) => (
    <ButtonGroupContext.Provider value={size}>
      <div
        ref={ref}
        role="group"
        className={cn("button-group", `button-group--${size}`, className)}
        {...props}
      >
        {children}
      </div>
    </ButtonGroupContext.Provider>
  ),
);

ButtonGroup.displayName = "ButtonGroup";

export const ButtonGroupItem = React.forwardRef<HTMLElement, ButtonGroupItemProps>(
  (
    { children, href, leadingIcon, trailingIcon, className, disabled, type = "button", ...props },
    ref,
  ) => {
    const Link = useLinkComponent();
    const size = useButtonGroupSize();

    const classes = cn("button-group-item", `button-group-item--${size}`, className);

    const content = (
      <>
        {leadingIcon && <span className="button-group-item__icon">{leadingIcon}</span>}
        <span className="button-group-item__label">{children}</span>
        {trailingIcon && <span className="button-group-item__icon">{trailingIcon}</span>}
      </>
    );

    // Links can't be disabled, so a disabled link is a button
    if (href && !disabled) {
      return (
        <Link
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={classes}
          {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {content}
        </Link>
      );
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type={type}
        className={classes}
        disabled={disabled}
        {...props}
      >
        {content}
      </button>
    );
  },
);

ButtonGroupItem.displayName = "ButtonGroupItem";

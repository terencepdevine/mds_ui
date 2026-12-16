import React from "react";
import { cn } from "../../utils/cn";
import { useLinkComponent } from "../../utils/linkContext";
import spinnerPrimaryL from "../../assets/icons/spinner-primary-l.svg";
import spinnerPrimaryS from "../../assets/icons/spinner-primary-s.svg";
import spinnerTertiaryL from "../../assets/icons/spinner-tertiary-l.svg";
import spinnerTertiaryS from "../../assets/icons/spinner-tertiary-s.svg";
import spinnerWhiteL from "../../assets/icons/spinner-white-l.svg";
import spinnerWhiteS from "../../assets/icons/spinner-white-s.svg";
import type { ButtonProps, ButtonSize, ButtonVariant } from "./Button.types";
import "./Button.scss";

// Secondary and Tertiary share the blue spinner. Danger has no loading design
// yet, so it uses the white one.
const spinners: Record<ButtonVariant, Record<ButtonSize, string>> = {
  primary: { l: spinnerPrimaryL, s: spinnerPrimaryS },
  secondary: { l: spinnerTertiaryL, s: spinnerTertiaryS },
  tertiary: { l: spinnerTertiaryL, s: spinnerTertiaryS },
  danger: { l: spinnerWhiteL, s: spinnerWhiteS },
};

const spinnerSizes: Record<ButtonSize, number> = { l: 24, s: 16 };

export const Button = React.forwardRef<HTMLElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "l",
      children,
      href,
      loading = false,
      fullWidth = false,
      leadingIcon,
      trailingIcon,
      className,
      disabled,
      type = "button",
      ...props
    },
    ref,
  ) => {
    const Link = useLinkComponent();

    const classes = cn(
      "button",
      `button--${variant}`,
      `button--${size}`,
      loading && "button--loading",
      fullWidth && "button--full-width",
      className,
    );

    const content = (
      <>
        {/* Kept in place while loading (but hidden) so the width doesn't change */}
        <span className="button__content">
          {leadingIcon && <span className="button__icon">{leadingIcon}</span>}
          <span className="button__label">{children}</span>
          {trailingIcon && <span className="button__icon">{trailingIcon}</span>}
        </span>
        {loading && (
          <img
            className="button__spinner"
            src={spinners[variant][size]}
            width={spinnerSizes[size]}
            height={spinnerSizes[size]}
            alt="Loading"
          />
        )}
      </>
    );

    // Links can't be disabled, so a disabled or loading link is a button
    if (href && !disabled && !loading) {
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
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {content}
      </button>
    );
  },
);

Button.displayName = "Button";

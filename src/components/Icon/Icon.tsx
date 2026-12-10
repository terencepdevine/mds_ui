import React from "react";
import { cn } from "../../utils/cn";
import type { IconProps } from "./Icon.types";
import "./Icon.scss";

/**
 * Builds an icon component. Each icon's SVGs are set as CSS masks in its own
 * SCSS (`.icon--<name>.icon--<size>`), and the mask is painted with the
 * current color, so any icon can take any color.
 */
export const createIcon = (name: string, displayName: string) => {
  const IconComponent = React.forwardRef<HTMLSpanElement, IconProps>(
    ({ size = "md", color, label, className, style, ...props }, ref) => (
      <span
        ref={ref}
        className={cn("icon", `icon--${name}`, `icon--${size}`, className)}
        style={color ? { ...style, color } : style}
        role={label ? "img" : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
        {...props}
      />
    ),
  );

  IconComponent.displayName = displayName;
  return IconComponent;
};

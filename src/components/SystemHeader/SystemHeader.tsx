import React from "react";
import { cn } from "../../utils/cn";
import type { SystemHeaderProps } from "./SystemHeader.types";
import "./SystemHeader.scss";

export const SystemHeader = React.forwardRef<HTMLElement, SystemHeaderProps>(
  ({ name, thumbnailSrc, search, actions, className, ...props }, ref) => (
    <header ref={ref} className={cn("system-header", className)} {...props}>
      <div className="system-header__title">
        {thumbnailSrc && (
          <img
            className="system-header__thumbnail"
            src={thumbnailSrc}
            width={48}
            height={48}
            alt=""
          />
        )}
        <span className="system-header__name">{name}</span>
      </div>
      {search && <div className="system-header__search">{search}</div>}
      {actions && <div className="system-header__actions">{actions}</div>}
    </header>
  ),
);

SystemHeader.displayName = "SystemHeader";

import React from "react";
import { cn } from "../../utils/cn";
import type { GridProps } from "./Grid.types";
import "./Grid.scss";

/** Even three-column layout grid, for forms and other views */
export const Grid = React.forwardRef<HTMLDivElement, GridProps>(
  ({ children, className, ...props }, ref) => (
    <div ref={ref} className={cn("grid", className)} {...props}>
      {children}
    </div>
  ),
);

Grid.displayName = "Grid";

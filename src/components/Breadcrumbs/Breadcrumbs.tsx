import React from "react";
import { cn } from "../../utils/cn";
import { useLinkComponent } from "../../utils/linkContext";
import type { BreadcrumbsProps } from "./Breadcrumbs.types";
import "./Breadcrumbs.scss";

// A breadcrumb trail: each item links up the hierarchy, and the last one is
// the current page
export const Breadcrumbs = React.forwardRef<HTMLElement, BreadcrumbsProps>(
  ({ items, label = "Breadcrumb", className, ...props }, ref) => {
    const Link = useLinkComponent();

    if (items.length === 0) return null;

    return (
      <nav
        ref={ref}
        aria-label={label}
        className={cn("breadcrumbs", className)}
        {...props}
      >
        <ol className="breadcrumbs__list">
          {items.map((item, index) => {
            const isCurrent = index === items.length - 1;

            return (
              <li key={index} className="breadcrumbs__item">
                {item.href && !isCurrent ? (
                  <Link href={item.href} className="breadcrumbs__link">
                    {item.label}
                  </Link>
                ) : (
                  <span
                    className={cn(
                      "breadcrumbs__text",
                      isCurrent && "breadcrumbs__text--current",
                    )}
                    aria-current={isCurrent ? "page" : undefined}
                  >
                    {item.label}
                  </span>
                )}
                <span className="breadcrumbs__separator" aria-hidden="true" />
              </li>
            );
          })}
        </ol>
      </nav>
    );
  },
);

Breadcrumbs.displayName = "Breadcrumbs";

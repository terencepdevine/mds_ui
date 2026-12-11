import React, { useId, useState } from "react";
import { cn } from "../../utils/cn";
import { useLinkComponent } from "../../utils/link";
import type { AccordionItemProps, AccordionProps } from "./Accordion.types";
import "./Accordion.scss";

export const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>(
  (
    {
      heading,
      subheading,
      icon,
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

    const id = useId();
    const triggerId = `${id}-trigger`;
    const contentId = `${id}-content`;

    const toggle = () => {
      const next = !open;
      if (!isControlled) setUncontrolledOpen(next);
      onOpenChange?.(next);
    };

    return (
      <div
        ref={ref}
        className={cn("accordion", open && "accordion--open", className)}
        {...props}
      >
        <button
          type="button"
          id={triggerId}
          className="accordion__trigger"
          aria-expanded={open}
          aria-controls={contentId}
          onClick={toggle}
        >
          {icon && <span className="accordion__icon">{icon}</span>}
          <span className="accordion__headings">
            {subheading && <span className="accordion__subheading">{subheading}</span>}
            <span className="accordion__heading">{heading}</span>
          </span>
          {/* Masked so it follows the trigger's color on hover */}
          <span className="accordion__chevron" aria-hidden="true" />
        </button>
        {/* Stays mounted so opening and closing can animate; CSS hides it
            from keyboard and screen readers while closed */}
        <div
          id={contentId}
          role="region"
          aria-labelledby={triggerId}
          className="accordion__content"
        >
          <div className="accordion__panel">{children}</div>
        </div>
      </div>
    );
  },
);

Accordion.displayName = "Accordion";

export const AccordionItem = React.forwardRef<HTMLAnchorElement, AccordionItemProps>(
  ({ href, icon, children, className, ...props }, ref) => {
    const Link = useLinkComponent();

    return (
      <Link
        ref={ref}
        href={href}
        className={cn("accordion-item", className)}
        {...props}
      >
        {icon && <span className="accordion-item__icon">{icon}</span>}
        <span className="accordion-item__label">{children}</span>
      </Link>
    );
  },
);

AccordionItem.displayName = "AccordionItem";

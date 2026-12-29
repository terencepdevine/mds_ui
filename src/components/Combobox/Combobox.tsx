import React, {
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { cn } from "../../utils/cn";
import { useDisclosure } from "../../utils/useDisclosure";
import { IconCheck } from "../IconCheck";
import { IconChevronDown } from "../IconChevronDown";
import { IconX } from "../IconX";
import type { ComboboxOption, ComboboxProps } from "./Combobox.types";
import "./Combobox.scss";

const EMPTY: string[] = [];

/**
 * Multiple-select combobox. The trigger follows the ARIA select-only
 * combobox pattern: focus stays on it while the arrow keys move through the
 * list (aria-activedescendant), and Enter or Space toggles an option. Picked
 * options show as chips that remove themselves when clicked.
 */
export const Combobox = React.forwardRef<HTMLDivElement, ComboboxProps>(
  (
    {
      options,
      value: valueProp,
      defaultValue = EMPTY,
      onValueChange,
      label,
      description,
      required = false,
      placeholder = "Select options",
      open: openProp,
      defaultOpen = false,
      onOpenChange,
      disabled = false,
      className,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledby,
      ...props
    },
    ref,
  ) => {
    const { isOpen: open, setOpen } = useDisclosure(openProp, defaultOpen, onOpenChange);

    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
    const value = valueProp ?? uncontrolledValue;

    const setValue = (next: string[]) => {
      if (valueProp === undefined) setUncontrolledValue(next);
      onValueChange?.(next);
    };

    const toggle = (option: ComboboxOption) => {
      if (option.disabled) return;
      setValue(
        value.includes(option.value)
          ? value.filter((v) => v !== option.value)
          : [...value, option.value],
      );
    };

    const id = useId();
    const triggerId = `${id}-trigger`;
    const descriptionId = `${id}-description`;
    const listId = `${id}-list`;
    const optionId = (index: number) => `${id}-option-${index}`;

    const rootRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const listRef = useRef<HTMLUListElement>(null);

    useImperativeHandle(ref, () => rootRef.current as HTMLDivElement);

    // Highlighted option, moved by the arrow keys and the pointer
    const [highlighted, setHighlighted] = useState(-1);

    const enabledIndexes = options.flatMap((option, index) =>
      option.disabled ? [] : [index],
    );

    const close = useCallback(() => setOpen(false), [setOpen]);

    const openList = (start: "first" | "last" = "first") => {
      const selected = options.findIndex(
        (option) => !option.disabled && value.includes(option.value),
      );
      const edge = start === "first" ? enabledIndexes[0] : enabledIndexes.at(-1);
      setHighlighted(selected >= 0 ? selected : (edge ?? -1));
      setOpen(true);
    };

    // Close on a click outside the field and list
    useEffect(() => {
      if (!open) return;

      const handlePointerDown = (event: MouseEvent) => {
        if (!rootRef.current?.contains(event.target as Node)) close();
      };

      document.addEventListener("mousedown", handlePointerDown);
      return () => document.removeEventListener("mousedown", handlePointerDown);
    }, [open, close]);

    // Keep the highlighted option in view while moving through a long list
    useEffect(() => {
      if (!open || highlighted < 0) return;
      listRef.current
        ?.querySelector(`[data-index="${highlighted}"]`)
        ?.scrollIntoView({ block: "nearest" });
    }, [open, highlighted]);

    const move = (step: 1 | -1) => {
      const position = enabledIndexes.indexOf(highlighted);
      const next =
        position < 0
          ? step === 1
            ? 0
            : enabledIndexes.length - 1
          : Math.min(Math.max(position + step, 0), enabledIndexes.length - 1);
      if (enabledIndexes[next] !== undefined) setHighlighted(enabledIndexes[next]);
    };

    // Enter and Space reach the button as a click (detail 0). With the list
    // open they toggle the highlighted option; otherwise a click opens or
    // closes the list.
    const handleClick: React.MouseEventHandler<HTMLButtonElement> = (event) => {
      if (open && event.detail === 0 && options[highlighted]) {
        toggle(options[highlighted]);
      } else if (open) {
        close();
      } else {
        openList();
      }
    };

    const handleKeyDown: React.KeyboardEventHandler<HTMLButtonElement> = (event) => {
      switch (event.key) {
        case "ArrowDown":
          event.preventDefault();
          if (open) move(1);
          else openList("first");
          break;
        case "ArrowUp":
          event.preventDefault();
          if (open) move(-1);
          else openList("last");
          break;
        case "Home":
        case "End":
          if (!open) return;
          event.preventDefault();
          setHighlighted(
            (event.key === "Home" ? enabledIndexes[0] : enabledIndexes.at(-1)) ?? -1,
          );
          break;
        case "Escape":
          if (open) {
            event.preventDefault();
            close();
          }
          break;
        case "Tab":
          if (open) close();
          break;
      }
    };

    const remove = (option: ComboboxOption) => {
      setValue(value.filter((v) => v !== option.value));
      // The chip goes away, so keep focus in the field
      triggerRef.current?.focus();
    };

    const selected = value
      .map((v) => options.find((option) => option.value === v))
      .filter((option): option is ComboboxOption => option !== undefined);

    return (
      <div
        ref={rootRef}
        className={cn(
          "combobox",
          open && "combobox--open",
          disabled && "combobox--disabled",
          className,
        )}
        {...props}
      >
        {label && (
          // Heading/XS
          // A click focuses the field, as with a native select, rather than
          // activating the button
          <label
            className="combobox__label"
            htmlFor={triggerId}
            onClick={(event) => {
              event.preventDefault();
              triggerRef.current?.focus();
            }}
          >
            {label}
            {required && (
              <span className="combobox__required" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}

        {/* The list opens under the field, not under the description */}
        <div className="combobox__control">
          <div className="combobox__field">
            {/* Covers the whole field, so a click anywhere but a chip opens it */}
            <button
              ref={triggerRef}
              id={triggerId}
              type="button"
              role="combobox"
              className="combobox__trigger"
              // Named by aria-labelledby, then aria-label, then the <label>,
              // then the placeholder
              aria-label={
                ariaLabelledby || (label && !ariaLabel)
                  ? undefined
                  : (ariaLabel ?? placeholder)
              }
              aria-labelledby={ariaLabelledby}
              aria-describedby={description ? descriptionId : undefined}
              aria-required={required || undefined}
              aria-haspopup="listbox"
              aria-expanded={open}
              aria-controls={listId}
              aria-activedescendant={
                open && highlighted >= 0 ? optionId(highlighted) : undefined
              }
              disabled={disabled}
              onClick={handleClick}
              onKeyDown={handleKeyDown}
            />
  
            <div className="combobox__values">
              {selected.length === 0 ? (
                // Text/S/Italic
                <span className="combobox__placeholder" aria-hidden="true">
                  {placeholder}
                </span>
              ) : (
                selected.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className="combobox__chip"
                    aria-label={`Remove ${option.label}`}
                    disabled={disabled}
                    onClick={() => remove(option)}
                  >
                    <span className="combobox__chip-label">{option.label}</span>
                    <IconX size="sm" className="combobox__chip-icon" />
                  </button>
                ))
              )}
            </div>
  
            <span className="combobox__arrow" aria-hidden="true">
              <IconChevronDown className="combobox__arrow-icon" />
            </span>
          </div>
  
          <ul
            ref={listRef}
            id={listId}
            role="listbox"
            aria-multiselectable="true"
            className="combobox__list"
            hidden={!open}
          >
            {options.map((option, index) => {
              const isSelected = value.includes(option.value);
  
              return (
                <li
                  key={option.value}
                  id={optionId(index)}
                  data-index={index}
                  role="option"
                  aria-selected={isSelected}
                  aria-disabled={option.disabled || undefined}
                  className={cn(
                    "combobox__option",
                    isSelected && "combobox__option--selected",
                    index === highlighted && "combobox__option--highlighted",
                    option.disabled && "combobox__option--disabled",
                  )}
                  // Keep focus on the trigger
                  onMouseDown={(event) => event.preventDefault()}
                  onMouseMove={() => !option.disabled && setHighlighted(index)}
                  onClick={() => toggle(option)}
                >
                  <span className="combobox__option-name">
                    <span className="combobox__option-label">{option.label}</span>
                    {isSelected && (
                      <IconCheck size="sm" className="combobox__option-check" />
                    )}
                  </span>
                  {option.description && (
                    <span className="combobox__option-description">
                      {option.description}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {description && (
          // Text/2XS/Italic
          <p id={descriptionId} className="combobox__description">
            {description}
          </p>
        )}
      </div>
    );
  },
);

Combobox.displayName = "Combobox";

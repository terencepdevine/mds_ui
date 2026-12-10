import React, { useEffect, useImperativeHandle, useRef, useState } from "react";
import { cn } from "../../utils/cn";
import searchIcon from "../../assets/icons/search.svg";
import type { SearchProps } from "./Search.types";
import "./Search.scss";

export const Search = React.forwardRef<HTMLInputElement, SearchProps>(
  (
    {
      placeholder = "Search",
      shortcut = true,
      className,
      value,
      defaultValue,
      onChange,
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    const inputRef = useRef<HTMLInputElement>(null);
    useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    // Tracks emptiness for the shortcut hint, in controlled and uncontrolled use
    const [uncontrolledEmpty, setUncontrolledEmpty] = useState(!defaultValue);
    const isEmpty = value !== undefined ? String(value) === "" : uncontrolledEmpty;

    useEffect(() => {
      if (!shortcut) return;

      const handleKeyDown = (event: KeyboardEvent) => {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
          event.preventDefault();
          inputRef.current?.focus();
        }
      };

      document.addEventListener("keydown", handleKeyDown);
      return () => document.removeEventListener("keydown", handleKeyDown);
    }, [shortcut]);

    const handleChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
      setUncontrolledEmpty(event.target.value === "");
      onChange?.(event);
    };

    // Escape leaves the field
    const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (event) => {
      onKeyDown?.(event);
      if (event.key === "Escape") inputRef.current?.blur();
    };

    return (
      <label className={cn("search", className)}>
        <img
          className="search__icon"
          src={searchIcon}
          width={20}
          height={20}
          alt=""
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="search"
          className="search__input"
          placeholder={placeholder}
          aria-label={props["aria-label"] ?? placeholder}
          aria-keyshortcuts={shortcut ? "Control+K Meta+K" : undefined}
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          {...props}
        />
        {shortcut && isEmpty && (
          <span className="search__shortcut" aria-hidden="true">
            <kbd className="search__key">Ctrl</kbd>
            <kbd className="search__key">K</kbd>
          </span>
        )}
      </label>
    );
  },
);

Search.displayName = "Search";

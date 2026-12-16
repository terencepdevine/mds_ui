import { useCallback, useState } from "react";

/**
 * Open/closed state for components that can be controlled (`open` plus
 * `onOpenChange`) or uncontrolled (`defaultOpen`).
 */
export const useDisclosure = (
  open: boolean | undefined,
  defaultOpen: boolean,
  onOpenChange?: (open: boolean) => void,
) => {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : uncontrolledOpen;

  const setOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) setUncontrolledOpen(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  return { isOpen, setOpen };
};

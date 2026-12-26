import { createContext, useContext } from "react";
import type { ButtonGroupSize } from "./ButtonGroup.types";

/** The size of the nearest ButtonGroup, which its items take */
export const ButtonGroupContext = createContext<ButtonGroupSize>("sm");

export const useButtonGroupSize = () => useContext(ButtonGroupContext);

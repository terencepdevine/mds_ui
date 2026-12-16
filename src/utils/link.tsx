import { ReactNode } from "react";
import { LinkComponent, LinkContext } from "./linkContext";

export interface LinkProviderProps {
  /** Link component, e.g. an adapter for React Router's Link */
  component: LinkComponent;
  children: ReactNode;
}

/** Sets the link component for every library component below it */
export const LinkProvider = ({ component, children }: LinkProviderProps) => (
  <LinkContext.Provider value={component}>{children}</LinkContext.Provider>
);

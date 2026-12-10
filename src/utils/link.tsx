import { AnchorHTMLAttributes, ElementType, ReactNode, createContext, useContext } from "react";

/**
 * Component used to render links inside the library (Button with `href`,
 * AppHeader items), so apps can plug in their router's Link. It receives
 * `href` plus the usual anchor attributes.
 */
export type LinkComponent = ElementType<
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }
>;

const LinkContext = createContext<LinkComponent>("a");

export interface LinkProviderProps {
  /** Link component, e.g. an adapter for React Router's Link */
  component: LinkComponent;
  children: ReactNode;
}

/** Sets the link component for every library component below it */
export const LinkProvider = ({ component, children }: LinkProviderProps) => (
  <LinkContext.Provider value={component}>{children}</LinkContext.Provider>
);

/** The link component from the nearest LinkProvider, or a plain `a` */
export const useLinkComponent = () => useContext(LinkContext);

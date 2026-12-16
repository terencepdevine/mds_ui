import { AnchorHTMLAttributes, ElementType, createContext, useContext } from "react";

/**
 * Component used to render links inside the library (Button with `href`,
 * AppHeader, Accordion, Breadcrumbs and SidebarNav items), so apps can plug in
 * their router's Link. It receives `href` plus the usual anchor attributes.
 */
export type LinkComponent = ElementType<
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }
>;

export const LinkContext = createContext<LinkComponent>("a");

/** The link component from the nearest LinkProvider, or a plain `a` */
export const useLinkComponent = () => useContext(LinkContext);

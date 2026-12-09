import type { NavbarStyleConfig } from "./default";
export type { NavbarStyleConfig };

export const minimalStyle: NavbarStyleConfig = {
  bar: "sticky top-0 z-40 w-full border-b border-border bg-background",
  inner: "mx-auto flex h-14 max-w-6xl items-center justify-between px-6",
  brand: "text-sm font-medium tracking-tight text-foreground",
  links: "hidden items-center gap-6 md:flex",
  link: "text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground",
  linkActive: "text-sm text-foreground underline decoration-foreground/40 underline-offset-8",
  actions: "hidden items-center gap-4 md:flex",
  mobileToggle: "flex h-9 w-9 items-center justify-center text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground/20 md:hidden",
  mobileMenu: "flex flex-col gap-1 border-t border-border bg-background px-6 py-3 md:hidden",
  mobileLink: "px-2 py-2 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground",
  actionSecondary: "text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground",
  actionPrimary: "border border-foreground bg-transparent px-3.5 py-1.5 text-sm text-foreground transition-colors duration-150 hover:bg-foreground hover:text-background",
};

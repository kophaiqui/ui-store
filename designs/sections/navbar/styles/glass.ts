import type { NavbarStyleConfig } from "./default";
export type { NavbarStyleConfig };

export const glassStyle: NavbarStyleConfig = {
  bar: "sticky top-0 z-40 w-full border-b border-black/8 bg-black/4 backdrop-blur-xl dark:border-white/10 dark:bg-white/5",
  inner: "mx-auto flex h-14 max-w-6xl items-center justify-between px-6",
  brand: "text-base font-semibold text-foreground",
  links: "hidden items-center gap-6 md:flex",
  link: "text-sm text-foreground/60 transition-colors hover:text-foreground",
  linkActive: "text-sm font-medium text-sky-700 dark:text-sky-300",
  actions: "hidden items-center gap-3 md:flex",
  mobileToggle: "flex h-9 w-9 items-center justify-center rounded-xl text-foreground transition-colors hover:bg-black/6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40 dark:hover:bg-white/8 dark:focus-visible:ring-sky-400/40 md:hidden",
  mobileMenu: "flex flex-col gap-1 border-t border-black/8 bg-black/4 px-6 py-3 backdrop-blur-xl dark:border-white/10 dark:bg-white/5 md:hidden",
  mobileLink: "rounded-xl px-2 py-2 text-sm text-foreground/60 transition-colors hover:bg-black/6 hover:text-foreground dark:hover:bg-white/8",
  actionSecondary: "text-sm text-foreground/60 transition-colors hover:text-foreground",
  actionPrimary: "rounded-xl border border-sky-500/30 bg-sky-500/15 px-3.5 py-1.5 text-sm font-medium text-sky-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.30),0_2px_4px_rgba(0,0,0,0.08)] transition-colors hover:border-sky-500/45 hover:bg-sky-500/25 dark:border-sky-400/35 dark:bg-sky-400/20 dark:text-sky-200 dark:hover:border-sky-400/50 dark:hover:bg-sky-400/30",
};

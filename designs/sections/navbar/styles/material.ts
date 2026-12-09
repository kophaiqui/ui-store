import type { NavbarStyleConfig } from "./default";
export type { NavbarStyleConfig };

export const materialStyle: NavbarStyleConfig = {
  bar: "sticky top-0 z-40 w-full bg-violet-50 shadow-[0_1px_3px_rgba(103,80,164,0.12),0_1px_2px_rgba(103,80,164,0.08)] dark:bg-violet-950/60 dark:shadow-[0_1px_3px_rgba(0,0,0,0.3),0_1px_2px_rgba(0,0,0,0.24)]",
  inner: "mx-auto flex h-16 max-w-6xl items-center justify-between px-6",
  brand: "text-lg font-medium text-violet-900 dark:text-violet-100",
  links: "hidden items-center gap-2 md:flex",
  link: "rounded-full px-4 py-2 text-sm font-medium text-violet-900/70 transition-colors hover:bg-violet-200/60 dark:text-violet-100/70 dark:hover:bg-violet-800/40",
  linkActive: "rounded-full bg-violet-200 px-4 py-2 text-sm font-medium text-violet-900 dark:bg-violet-800/60 dark:text-violet-50",
  actions: "hidden items-center gap-2 md:flex",
  mobileToggle: "flex h-10 w-10 items-center justify-center rounded-full text-violet-900 transition-colors hover:bg-violet-200/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/40 dark:text-violet-100 dark:hover:bg-violet-800/40 md:hidden",
  mobileMenu: "flex flex-col gap-1 bg-violet-50 px-4 py-3 shadow-[0_1px_3px_rgba(103,80,164,0.12)] dark:bg-violet-950/60 md:hidden",
  mobileLink: "rounded-full px-4 py-2.5 text-sm font-medium text-violet-900/70 transition-colors hover:bg-violet-200/60 dark:text-violet-100/70 dark:hover:bg-violet-800/40",
  actionSecondary: "rounded-full px-4 py-2 text-sm font-medium text-violet-700 transition-colors hover:bg-violet-200/60 dark:text-violet-300 dark:hover:bg-violet-800/40",
  actionPrimary: "rounded-full bg-violet-600 px-5 py-2 text-sm font-medium text-white shadow-[0_1px_3px_rgba(103,80,164,0.3),0_1px_2px_rgba(103,80,164,0.2)] transition-all hover:bg-violet-700 hover:shadow-[0_2px_6px_rgba(103,80,164,0.35)] dark:bg-violet-500 dark:hover:bg-violet-400",
};

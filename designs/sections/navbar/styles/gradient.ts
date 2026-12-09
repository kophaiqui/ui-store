import type { NavbarStyleConfig } from "./default";
export type { NavbarStyleConfig };

export const gradientStyle: NavbarStyleConfig = {
  bar: "sticky top-0 z-40 w-full border-b border-[#FCE7F3] bg-white/85 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/85",
  inner: "mx-auto flex h-14 max-w-6xl items-center justify-between px-6",
  brand: "bg-gradient-to-r from-[#7C3AED] to-[#EC4899] bg-clip-text text-base font-bold text-transparent dark:from-fuchsia-400 dark:to-pink-400",
  links: "hidden items-center gap-6 md:flex",
  link: "text-sm text-zinc-500 transition-colors hover:text-[#7C3AED] dark:text-zinc-400 dark:hover:text-fuchsia-400",
  linkActive: "text-sm font-semibold text-[#7C3AED] dark:text-fuchsia-400",
  actions: "hidden items-center gap-3 md:flex",
  mobileToggle: "flex h-9 w-9 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-[#FCE7F3]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]/40 dark:hover:bg-zinc-800 dark:focus-visible:ring-fuchsia-500/40 md:hidden",
  mobileMenu: "flex flex-col gap-1 border-t border-[#FCE7F3] bg-white px-6 py-3 dark:border-zinc-800 dark:bg-zinc-900 md:hidden",
  mobileLink: "rounded-lg px-2 py-2 text-sm text-zinc-500 transition-colors hover:bg-[#FCE7F3]/60 hover:text-[#7C3AED] dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-fuchsia-400",
  actionSecondary: "text-sm text-zinc-500 transition-colors hover:text-[#7C3AED] dark:text-zinc-400 dark:hover:text-fuchsia-400",
  actionPrimary: "rounded-lg bg-gradient-to-r from-[#7C3AED] to-[#EC4899] px-3.5 py-1.5 text-sm font-medium text-white shadow-[0_4px_15px_rgba(124,58,237,0.2)] transition-all hover:from-[#6D28D9] hover:to-[#DB2777] hover:shadow-[0_4px_20px_rgba(124,58,237,0.3)] dark:from-fuchsia-600 dark:to-pink-500 dark:shadow-[0_4px_15px_rgba(217,70,239,0.25)] dark:hover:from-fuchsia-500 dark:hover:to-pink-400",
};

import type { NavbarStyleConfig } from "./default";
export type { NavbarStyleConfig };

export const neobrutalismStyle: NavbarStyleConfig = {
  bar: "sticky top-0 z-40 w-full border-b-2 border-zinc-950 bg-white dark:border-white dark:bg-[#111111]",
  inner: "mx-auto flex h-16 max-w-6xl items-center justify-between px-6",
  brand: "text-lg font-black uppercase tracking-tight text-zinc-950 dark:text-white",
  links: "hidden items-center gap-5 md:flex",
  link: "border-2 border-transparent px-2 py-1 text-sm font-bold text-zinc-950 transition-all duration-100 hover:border-zinc-950 hover:bg-yellow-300 dark:text-white dark:hover:border-white dark:hover:text-zinc-950",
  linkActive: "border-2 border-zinc-950 bg-yellow-300 px-2 py-1 text-sm font-bold text-zinc-950 dark:border-white",
  actions: "hidden items-center gap-3 md:flex",
  mobileToggle: "flex h-10 w-10 items-center justify-center border-2 border-zinc-950 bg-yellow-300 text-zinc-950 shadow-[3px_3px_0px_0px_#09090b] focus-visible:outline-2 focus-visible:outline-zinc-950 dark:border-white dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,0.7)] dark:focus-visible:outline-white md:hidden",
  mobileMenu: "flex flex-col gap-2 border-t-2 border-zinc-950 bg-white px-6 py-4 dark:border-white dark:bg-[#111111] md:hidden",
  mobileLink: "border-2 border-transparent px-2 py-2 text-sm font-bold text-zinc-950 transition-all duration-100 hover:border-zinc-950 hover:bg-yellow-300 dark:text-white dark:hover:border-white dark:hover:text-zinc-950",
  actionSecondary: "text-sm font-bold text-zinc-950 underline decoration-2 underline-offset-4 hover:bg-yellow-300 dark:text-white dark:hover:text-zinc-950",
  actionPrimary: "border-2 border-zinc-950 bg-yellow-300 px-4 py-1.5 text-sm font-bold text-zinc-950 shadow-[3px_3px_0px_0px_#09090b] transition-all duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0px_0px_#09090b] dark:border-white dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,0.7)] dark:hover:shadow-[1px_1px_0px_0px_rgba(255,255,255,0.7)]",
};

import type { NavbarStyleConfig } from "./default";
export type { NavbarStyleConfig };

export const terminalStyle: NavbarStyleConfig = {
  bar: "sticky top-0 z-40 w-full border-b border-[#16A34A] bg-white font-mono dark:border-[#22C55E] dark:bg-[#0F0F0F]",
  inner: "mx-auto flex h-12 max-w-6xl items-center justify-between px-6",
  brand: "text-sm font-bold text-[#16A34A] before:content-['$_'] dark:text-[#22C55E]",
  links: "hidden items-center gap-5 md:flex",
  link: "text-xs text-zinc-500 transition-colors hover:text-[#16A34A] before:content-['./'] dark:text-zinc-400 dark:hover:text-[#22C55E]",
  linkActive: "text-xs font-bold text-[#16A34A] before:content-['>_'] dark:text-[#22C55E]",
  actions: "hidden items-center gap-3 md:flex",
  mobileToggle: "flex h-8 w-8 items-center justify-center rounded-sm border border-[#16A34A] text-[#16A34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A]/50 dark:border-[#22C55E] dark:text-[#22C55E] dark:focus-visible:ring-[#22C55E]/50 md:hidden",
  mobileMenu: "flex flex-col gap-1 border-t border-[#16A34A] bg-white px-6 py-3 font-mono dark:border-[#22C55E] dark:bg-[#0F0F0F] md:hidden",
  mobileLink: "rounded-sm px-2 py-2 text-xs text-zinc-500 transition-colors hover:bg-[#16A34A]/10 hover:text-[#16A34A] before:content-['./'] dark:text-zinc-400 dark:hover:bg-[#22C55E]/10 dark:hover:text-[#22C55E]",
  actionSecondary: "font-mono text-xs text-zinc-500 transition-colors hover:text-[#16A34A] dark:text-zinc-400 dark:hover:text-[#22C55E]",
  actionPrimary: "rounded-sm border border-[#16A34A] bg-[#16A34A] px-3 py-1 font-mono text-xs font-bold text-white transition-colors hover:border-[#15803D] hover:bg-[#15803D] dark:border-[#22C55E] dark:bg-[#22C55E] dark:text-black dark:shadow-[0_0_8px_rgba(34,197,94,0.35)] dark:hover:border-[#16A34A] dark:hover:bg-[#16A34A]",
};

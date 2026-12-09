import type { NavbarStyleConfig } from "./default";
export type { NavbarStyleConfig };

export const neumorphismStyle: NavbarStyleConfig = {
  bar: "sticky top-0 z-40 w-full bg-[#e8ecf1] shadow-[0_6px_12px_rgba(163,177,198,0.45)] dark:bg-[#1E293B] dark:shadow-[0_6px_12px_rgba(0,0,0,0.5)]",
  inner: "mx-auto flex h-16 max-w-6xl items-center justify-between px-6",
  brand: "text-base font-semibold text-slate-700 dark:text-slate-200",
  links: "hidden items-center gap-3 md:flex",
  link: "rounded-xl px-4 py-2 text-sm text-slate-500 transition-shadow hover:shadow-[3px_3px_6px_rgba(163,177,198,0.4),-3px_-3px_6px_rgba(255,255,255,0.7)] dark:text-slate-400 dark:hover:shadow-[3px_3px_6px_rgba(0,0,0,0.5),-3px_-3px_6px_rgba(255,255,255,0.04)]",
  linkActive: "rounded-xl px-4 py-2 text-sm font-medium text-[#6366F1] shadow-[inset_3px_3px_6px_rgba(163,177,198,0.4),inset_-3px_-3px_6px_rgba(255,255,255,0.7)] dark:text-[#818CF8] dark:shadow-[inset_3px_3px_6px_rgba(0,0,0,0.5),inset_-3px_-3px_6px_rgba(255,255,255,0.03)]",
  actions: "hidden items-center gap-3 md:flex",
  mobileToggle: "flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 shadow-[3px_3px_6px_rgba(163,177,198,0.4),-3px_-3px_6px_rgba(255,255,255,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/40 dark:text-slate-300 dark:shadow-[3px_3px_6px_rgba(0,0,0,0.5),-3px_-3px_6px_rgba(255,255,255,0.04)] dark:focus-visible:ring-[#818CF8]/40 md:hidden",
  mobileMenu: "flex flex-col gap-2 bg-[#e8ecf1] px-6 py-4 dark:bg-[#1E293B] md:hidden",
  mobileLink: "rounded-xl px-4 py-2.5 text-sm text-slate-500 transition-shadow hover:shadow-[inset_2px_2px_5px_rgba(163,177,198,0.4),inset_-2px_-2px_5px_rgba(255,255,255,0.7)] dark:text-slate-400 dark:hover:shadow-[inset_2px_2px_5px_rgba(0,0,0,0.5),inset_-2px_-2px_5px_rgba(255,255,255,0.03)]",
  actionSecondary: "rounded-xl px-3 py-1.5 text-sm text-slate-500 transition-colors hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200",
  actionPrimary: "rounded-xl px-4 py-1.5 text-sm font-medium text-[#6366F1] shadow-[3px_3px_6px_rgba(163,177,198,0.4),-3px_-3px_6px_rgba(255,255,255,0.7)] transition-shadow hover:shadow-[2px_2px_4px_rgba(163,177,198,0.35),-2px_-2px_4px_rgba(255,255,255,0.6)] active:shadow-[inset_2px_2px_4px_rgba(163,177,198,0.4),inset_-2px_-2px_4px_rgba(255,255,255,0.6)] dark:text-[#818CF8] dark:shadow-[3px_3px_6px_rgba(0,0,0,0.5),-3px_-3px_6px_rgba(255,255,255,0.04)] dark:hover:shadow-[2px_2px_4px_rgba(0,0,0,0.4),-2px_-2px_4px_rgba(255,255,255,0.03)] dark:active:shadow-[inset_2px_2px_4px_rgba(0,0,0,0.5),inset_-2px_-2px_4px_rgba(255,255,255,0.03)]",
};

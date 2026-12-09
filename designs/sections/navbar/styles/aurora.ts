import type { NavbarStyleConfig } from "./default";
export type { NavbarStyleConfig };

export const auroraStyle: NavbarStyleConfig = {
  bar: "sticky top-0 z-40 w-full border-b border-indigo-400/15 bg-[#0b0820]/80 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.4)]",
  inner: "mx-auto flex h-14 max-w-6xl items-center justify-between px-6",
  brand: "bg-gradient-to-r from-teal-300 via-indigo-300 to-violet-300 bg-clip-text text-base font-semibold text-transparent",
  links: "hidden items-center gap-6 md:flex",
  link: "text-sm text-indigo-200/70 transition-colors hover:text-teal-300",
  linkActive: "text-sm font-medium text-teal-300 drop-shadow-[0_0_8px_rgba(45,212,191,0.5)]",
  actions: "hidden items-center gap-3 md:flex",
  mobileToggle: "flex h-9 w-9 items-center justify-center rounded-lg text-indigo-100 transition-colors hover:bg-indigo-400/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/40 md:hidden",
  mobileMenu: "flex flex-col gap-1 border-t border-indigo-400/15 bg-[#0b0820]/95 px-6 py-3 md:hidden",
  mobileLink: "rounded-lg px-2 py-2 text-sm text-indigo-200/70 transition-colors hover:bg-indigo-400/10 hover:text-teal-300",
  actionSecondary: "text-sm text-indigo-200/70 transition-colors hover:text-teal-300",
  actionPrimary: "rounded-lg bg-gradient-to-r from-teal-500 via-indigo-500 to-violet-500 px-3.5 py-1.5 text-sm font-medium text-white shadow-[0_0_20px_rgba(45,212,191,0.3)] transition-shadow hover:shadow-[0_0_28px_rgba(45,212,191,0.45)]",
};

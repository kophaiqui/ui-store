import type { NavbarStyleConfig } from "./default";
export type { NavbarStyleConfig };

export const pixelStyle: NavbarStyleConfig = {
  bar: "sticky top-0 z-40 w-full border-b-4 border-[#ef476f] bg-[#0d0d12] font-mono shadow-[0_4px_0_0_#000]",
  inner: "mx-auto flex h-14 max-w-6xl items-center justify-between px-6",
  brand: "text-sm font-bold uppercase tracking-widest text-[#06d6a0]",
  links: "hidden items-center gap-5 md:flex",
  link: "text-xs font-bold uppercase tracking-wider text-zinc-400 transition-colors duration-100 hover:text-[#06d6a0]",
  linkActive: "bg-[#ef476f] px-2 py-1 text-xs font-bold uppercase tracking-wider text-black",
  actions: "hidden items-center gap-3 md:flex",
  mobileToggle: "flex h-9 w-9 items-center justify-center border-4 border-[#06d6a0] text-[#06d6a0] focus-visible:outline-4 focus-visible:outline-[#ef476f] md:hidden",
  mobileMenu: "flex flex-col gap-1 border-t-4 border-[#ef476f] bg-[#0d0d12] px-6 py-3 font-mono md:hidden",
  mobileLink: "px-2 py-2 text-xs font-bold uppercase tracking-wider text-zinc-400 transition-colors duration-100 hover:bg-[#ef476f] hover:text-black",
  actionSecondary: "font-mono text-xs font-bold uppercase tracking-wider text-zinc-400 transition-colors duration-100 hover:text-[#06d6a0]",
  actionPrimary: "bg-[#ef476f] px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-black shadow-[3px_3px_0_0_#000] transition-all duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_0_#000]",
};

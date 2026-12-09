import type { NavbarStyleConfig } from "./default";
export type { NavbarStyleConfig };

export const retroStyle: NavbarStyleConfig = {
  bar: "sticky top-0 z-40 w-full border-b-2 border-[#3d2410] bg-[#fdf6e3] shadow-[0_3px_0_0_#3d2410] dark:border-[#A78BFA] dark:bg-[#161324] dark:shadow-[0_3px_0_0_#A78BFA]",
  inner: "mx-auto flex h-14 max-w-6xl items-center justify-between px-6",
  brand: "font-serif text-lg font-bold italic text-[#3d2410] dark:text-[#F5F3FF]",
  links: "hidden items-center gap-6 md:flex",
  link: "text-sm font-medium text-[#3d2410]/70 transition-colors hover:text-[#e8743b] dark:text-[#F5F3FF]/70 dark:hover:text-[#A78BFA]",
  linkActive: "text-sm font-bold text-[#e8743b] underline decoration-2 underline-offset-4 dark:text-[#A78BFA]",
  actions: "hidden items-center gap-3 md:flex",
  mobileToggle: "flex h-9 w-9 items-center justify-center rounded-sm border-2 border-[#3d2410] bg-[#e8743b] text-[#2c1a0e] shadow-[2px_2px_0px_0px_#3d2410] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8743b]/50 dark:border-[#A78BFA] dark:bg-[#A78BFA] dark:text-[#F5F3FF] dark:shadow-[2px_2px_0px_0px_#A78BFA] dark:focus-visible:ring-[#A78BFA]/50 md:hidden",
  mobileMenu: "flex flex-col gap-1 border-t-2 border-[#3d2410] bg-[#fdf6e3] px-6 py-3 dark:border-[#A78BFA] dark:bg-[#161324] md:hidden",
  mobileLink: "rounded-sm px-2 py-2 text-sm font-medium text-[#3d2410]/70 transition-colors hover:bg-[#e8743b]/15 hover:text-[#e8743b] dark:text-[#F5F3FF]/70 dark:hover:bg-[#A78BFA]/15 dark:hover:text-[#A78BFA]",
  actionSecondary: "text-sm font-medium text-[#3d2410]/70 transition-colors hover:text-[#e8743b] dark:text-[#F5F3FF]/70 dark:hover:text-[#A78BFA]",
  actionPrimary: "rounded-sm border-2 border-[#3d2410] bg-[#e8743b] px-3.5 py-1.5 text-sm font-bold text-[#2c1a0e] shadow-[3px_3px_0px_0px_#3d2410] transition-all duration-150 hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_#3d2410] dark:border-[#A78BFA] dark:bg-[#A78BFA] dark:text-[#F5F3FF] dark:shadow-[3px_3px_0px_0px_#A78BFA] dark:hover:shadow-[2px_2px_0px_0px_#A78BFA]",
};

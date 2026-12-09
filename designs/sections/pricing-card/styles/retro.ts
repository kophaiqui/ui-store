import type { PricingCardStyleConfig } from "./default";
export type { PricingCardStyleConfig };

export const retroStyle: PricingCardStyleConfig = {
  card: "flex w-full max-w-sm flex-col rounded-sm border-2 border-[#3d2410] bg-[#fdf6e3] p-6 shadow-[4px_4px_0px_0px_#3d2410] dark:border-[#A78BFA] dark:bg-[#161324] dark:shadow-[4px_4px_0px_0px_#A78BFA]",
  featured: "bg-[#fbe9c6] shadow-[7px_7px_0px_0px_#e8743b] dark:bg-[#1e1936] dark:shadow-[7px_7px_0px_0px_#A78BFA]",
  badge: "mb-3 inline-block w-fit rounded-sm border-2 border-[#3d2410] bg-[#e8743b] px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-[#2c1a0e] dark:border-[#A78BFA] dark:bg-[#A78BFA] dark:text-[#F5F3FF]",
  name: "text-sm font-bold uppercase tracking-widest text-[#e8743b] dark:text-[#A78BFA]",
  priceRow: "mb-1 mt-2 flex items-baseline gap-1",
  price: "font-serif text-5xl font-bold tracking-tight text-[#3d2410] dark:text-[#F5F3FF]",
  period: "text-sm text-[#3d2410]/60 dark:text-[#F5F3FF]/60",
  description: "mb-6 text-sm text-[#3d2410]/75 dark:text-[#F5F3FF]/70",
  features: "mb-6 flex flex-1 flex-col gap-2.5",
  feature: "flex items-start gap-2 text-sm text-[#3d2410] dark:text-[#F5F3FF]/90",
  check: "mt-0.5 shrink-0 text-[#e8743b] dark:text-[#A78BFA]",
  cta: "w-full rounded-sm border-2 border-[#3d2410] bg-[#fdf6e3] py-2.5 text-center text-sm font-bold text-[#3d2410] shadow-[3px_3px_0px_0px_#3d2410] transition-all duration-150 hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_#3d2410] dark:border-[#A78BFA] dark:bg-[#161324] dark:text-[#A78BFA] dark:shadow-[3px_3px_0px_0px_#A78BFA] dark:hover:shadow-[2px_2px_0px_0px_#A78BFA]",
  ctaFeatured: "w-full rounded-sm border-2 border-[#3d2410] bg-[#e8743b] py-2.5 text-center text-sm font-bold text-[#2c1a0e] shadow-[3px_3px_0px_0px_#3d2410] transition-all duration-150 hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_#3d2410] dark:border-[#A78BFA] dark:bg-[#A78BFA] dark:text-[#F5F3FF] dark:shadow-[3px_3px_0px_0px_#A78BFA] dark:hover:shadow-[2px_2px_0px_0px_#A78BFA]",
};

import type { PricingCardStyleConfig } from "./default";
export type { PricingCardStyleConfig };

export const neobrutalismStyle: PricingCardStyleConfig = {
  card: "flex w-full max-w-sm flex-col border-2 border-zinc-950 bg-white p-6 shadow-[4px_4px_0px_0px_#09090b] dark:border-white dark:bg-[#111111] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.7)]",
  featured: "bg-yellow-200 shadow-[8px_8px_0px_0px_#09090b] dark:bg-[#1c1a0a] dark:shadow-[8px_8px_0px_0px_rgba(253,224,71,0.9)]",
  badge: "mb-3 inline-block w-fit -rotate-2 border-2 border-zinc-950 bg-pink-300 px-2.5 py-0.5 text-xs font-black uppercase tracking-wide text-zinc-950 dark:border-white",
  name: "text-sm font-black uppercase tracking-wide text-zinc-950 dark:text-white",
  priceRow: "mb-1 mt-2 flex items-baseline gap-1",
  price: "text-5xl font-black tracking-tight text-zinc-950 dark:text-white",
  period: "text-sm font-bold text-zinc-700 dark:text-zinc-300",
  description: "mb-6 text-sm font-medium text-zinc-700 dark:text-zinc-300",
  features: "mb-6 flex flex-1 flex-col gap-2.5",
  feature: "flex items-start gap-2 text-sm font-medium text-zinc-950 dark:text-white",
  check: "mt-0.5 shrink-0 text-zinc-950 dark:text-yellow-300",
  cta: "w-full border-2 border-zinc-950 bg-white py-2.5 text-center text-sm font-bold text-zinc-950 shadow-[3px_3px_0px_0px_#09090b] transition-all duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0px_0px_#09090b] dark:border-white dark:bg-[#111111] dark:text-white dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,0.7)] dark:hover:shadow-[1px_1px_0px_0px_rgba(255,255,255,0.7)]",
  ctaFeatured: "w-full border-2 border-zinc-950 bg-yellow-300 py-2.5 text-center text-sm font-bold text-zinc-950 shadow-[3px_3px_0px_0px_#09090b] transition-all duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0px_0px_#09090b] dark:border-white dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,0.7)] dark:hover:shadow-[1px_1px_0px_0px_rgba(255,255,255,0.7)]",
};

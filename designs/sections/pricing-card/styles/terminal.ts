import type { PricingCardStyleConfig } from "./default";
export type { PricingCardStyleConfig };

export const terminalStyle: PricingCardStyleConfig = {
  card: "flex w-full max-w-sm flex-col rounded-sm border border-[#16A34A] bg-white p-6 font-mono dark:border-[#22C55E] dark:bg-[#0F0F0F]",
  featured: "shadow-[0_0_16px_rgba(22,163,74,0.25)] dark:shadow-[0_0_16px_rgba(34,197,94,0.25)]",
  badge: "mb-3 inline-block w-fit rounded-sm bg-[#16A34A] px-2 py-0.5 text-xs font-bold text-white dark:bg-[#22C55E] dark:text-black",
  name: "text-xs font-bold uppercase tracking-widest text-[#16A34A] before:content-['#_'] dark:text-[#22C55E]",
  priceRow: "mb-1 mt-3 flex items-baseline gap-1",
  price: "text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100",
  period: "text-xs text-zinc-500 dark:text-zinc-400",
  description: "mb-6 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400",
  features: "mb-6 flex flex-1 flex-col gap-2",
  feature: "flex items-start gap-2 text-xs text-zinc-700 dark:text-zinc-300",
  check: "mt-0.5 shrink-0 text-[#16A34A] dark:text-[#22C55E]",
  cta: "w-full rounded-sm border border-[#16A34A] py-2.5 text-center text-sm font-bold text-[#16A34A] transition-all hover:bg-[#16A34A]/10 hover:shadow-[0_0_12px_rgba(22,163,74,0.2)] dark:border-[#22C55E] dark:text-[#22C55E] dark:hover:bg-[#22C55E]/10 dark:hover:shadow-[0_0_12px_rgba(34,197,94,0.2)]",
  ctaFeatured: "w-full rounded-sm border border-[#16A34A] bg-[#16A34A] py-2.5 text-center text-sm font-bold text-white transition-colors hover:border-[#15803D] hover:bg-[#15803D] dark:border-[#22C55E] dark:bg-[#22C55E] dark:text-black dark:shadow-[0_0_8px_rgba(34,197,94,0.35)] dark:hover:border-[#16A34A] dark:hover:bg-[#16A34A]",
};

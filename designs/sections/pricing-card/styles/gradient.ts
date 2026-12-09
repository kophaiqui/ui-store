import type { PricingCardStyleConfig } from "./default";
export type { PricingCardStyleConfig };

export const gradientStyle: PricingCardStyleConfig = {
  card: "flex w-full max-w-sm flex-col rounded-2xl border border-[#FCE7F3] bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.06)] dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)]",
  featured: "border-[#7C3AED]/40 shadow-[0_4px_20px_rgba(124,58,237,0.12)] dark:border-fuchsia-500/50 dark:shadow-[0_12px_40px_rgba(217,70,239,0.15)]",
  badge: "mb-3 inline-block w-fit rounded-full bg-gradient-to-r from-[#7C3AED] to-[#EC4899] px-2.5 py-0.5 text-xs font-semibold text-white dark:from-fuchsia-600 dark:to-pink-500",
  name: "text-sm font-semibold uppercase tracking-wide text-[#7C3AED] dark:text-fuchsia-400",
  priceRow: "mb-1 mt-2 flex items-baseline gap-1",
  price: "bg-gradient-to-r from-[#7C3AED] to-[#EC4899] bg-clip-text text-4xl font-extrabold tracking-tight text-transparent dark:from-fuchsia-400 dark:to-pink-400",
  period: "text-sm text-zinc-500 dark:text-zinc-400",
  description: "mb-6 text-sm text-zinc-600 dark:text-zinc-400",
  features: "mb-6 flex flex-1 flex-col gap-2.5",
  feature: "flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-200",
  check: "mt-0.5 shrink-0 text-[#EC4899] dark:text-pink-400",
  cta: "w-full rounded-xl border border-[#7C3AED]/25 py-2.5 text-center text-sm font-semibold text-[#7C3AED] transition-colors hover:border-[#7C3AED]/40 hover:bg-[#7C3AED]/5 dark:border-fuchsia-500/30 dark:text-fuchsia-300 dark:hover:border-fuchsia-500/50 dark:hover:bg-fuchsia-500/10",
  ctaFeatured: "w-full rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#EC4899] py-2.5 text-center text-sm font-semibold text-white shadow-[0_4px_15px_rgba(124,58,237,0.2)] transition-all hover:from-[#6D28D9] hover:to-[#DB2777] hover:shadow-[0_4px_20px_rgba(124,58,237,0.3)] dark:from-fuchsia-600 dark:to-pink-500 dark:shadow-[0_4px_15px_rgba(217,70,239,0.25)] dark:hover:from-fuchsia-500 dark:hover:to-pink-400",
};

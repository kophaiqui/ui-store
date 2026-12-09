import type { PricingCardStyleConfig } from "./default";
export type { PricingCardStyleConfig };

export const materialStyle: PricingCardStyleConfig = {
  card: "flex w-full max-w-sm flex-col rounded-3xl border border-violet-200/50 bg-violet-50 p-6 shadow-[0_1px_3px_rgba(103,80,164,0.12),0_1px_2px_rgba(103,80,164,0.08)] dark:border-violet-800/30 dark:bg-violet-950/30 dark:shadow-[0_1px_3px_rgba(0,0,0,0.3),0_1px_2px_rgba(0,0,0,0.24)]",
  featured: "border-violet-400 bg-violet-100 shadow-[0_2px_8px_rgba(103,80,164,0.16),0_1px_3px_rgba(103,80,164,0.10)] dark:border-violet-500/60 dark:bg-violet-900/40",
  badge: "mb-3 inline-block w-fit rounded-full bg-violet-600 px-3 py-0.5 text-xs font-medium text-white dark:bg-violet-500",
  name: "text-sm font-medium tracking-wide text-violet-700 dark:text-violet-300",
  priceRow: "mb-1 mt-2 flex items-baseline gap-1",
  price: "text-4xl font-normal tracking-tight text-violet-950 dark:text-violet-50",
  period: "text-sm text-violet-900/60 dark:text-violet-100/60",
  description: "mb-6 text-sm text-violet-900/70 dark:text-violet-100/70",
  features: "mb-6 flex flex-1 flex-col gap-2.5",
  feature: "flex items-start gap-2 text-sm text-violet-950/90 dark:text-violet-50/90",
  check: "mt-0.5 shrink-0 text-violet-600 dark:text-violet-300",
  cta: "w-full rounded-full border border-violet-300 py-2.5 text-center text-sm font-medium text-violet-700 transition-colors hover:bg-violet-100 dark:border-violet-700 dark:text-violet-200 dark:hover:bg-violet-900/40",
  ctaFeatured: "w-full rounded-full bg-violet-600 py-2.5 text-center text-sm font-medium text-white shadow-[0_1px_3px_rgba(103,80,164,0.3),0_1px_2px_rgba(103,80,164,0.2)] transition-all hover:bg-violet-700 hover:shadow-[0_2px_6px_rgba(103,80,164,0.35)] dark:bg-violet-500 dark:hover:bg-violet-400",
};

import type { PricingCardStyleConfig } from "./default";
export type { PricingCardStyleConfig };

export const glassStyle: PricingCardStyleConfig = {
  card: "flex w-full max-w-sm flex-col rounded-2xl border border-black/8 bg-black/4 p-6 backdrop-blur-xl shadow-lg shadow-black/8 dark:border-white/10 dark:bg-white/5 dark:shadow-2xl dark:shadow-black/40",
  featured: "border-sky-500/40 bg-sky-500/8 dark:border-sky-400/40 dark:bg-sky-400/10",
  badge: "mb-3 inline-block w-fit rounded-full border border-sky-500/30 bg-sky-500/15 px-2.5 py-0.5 text-xs font-semibold text-sky-700 dark:border-sky-400/35 dark:bg-sky-400/20 dark:text-sky-200",
  name: "text-sm font-semibold uppercase tracking-wide text-foreground/60",
  priceRow: "mb-1 mt-2 flex items-baseline gap-1",
  price: "text-4xl font-bold tracking-tight text-foreground",
  period: "text-sm text-foreground/55",
  description: "mb-6 text-sm text-foreground/65",
  features: "mb-6 flex flex-1 flex-col gap-2.5",
  feature: "flex items-start gap-2 text-sm text-foreground/90",
  check: "mt-0.5 shrink-0 text-sky-600 dark:text-sky-300",
  cta: "w-full rounded-xl border border-black/10 bg-black/4 py-2.5 text-center text-sm font-semibold text-foreground transition-colors hover:border-black/15 hover:bg-black/6 dark:border-white/10 dark:bg-white/5 dark:hover:border-white/20 dark:hover:bg-white/8",
  ctaFeatured: "w-full rounded-xl border border-sky-500/30 bg-sky-500/15 py-2.5 text-center text-sm font-semibold text-sky-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.30),0_2px_4px_rgba(0,0,0,0.08)] transition-colors hover:border-sky-500/45 hover:bg-sky-500/25 dark:border-sky-400/35 dark:bg-sky-400/20 dark:text-sky-200 dark:hover:border-sky-400/50 dark:hover:bg-sky-400/30",
};

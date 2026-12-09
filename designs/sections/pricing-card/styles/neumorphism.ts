import type { PricingCardStyleConfig } from "./default";
export type { PricingCardStyleConfig };

export const neumorphismStyle: PricingCardStyleConfig = {
  card: "flex w-full max-w-sm flex-col rounded-[2rem] bg-[#e8ecf1] p-7 shadow-[6px_6px_12px_rgba(163,177,198,0.5),-6px_-6px_12px_rgba(255,255,255,0.7)] dark:bg-[#1E293B] dark:shadow-[6px_6px_12px_rgba(0,0,0,0.5),-6px_-6px_12px_rgba(255,255,255,0.03)]",
  featured: "shadow-[10px_10px_20px_rgba(163,177,198,0.6),-10px_-10px_20px_rgba(255,255,255,0.8)] dark:shadow-[10px_10px_20px_rgba(0,0,0,0.6),-10px_-10px_20px_rgba(255,255,255,0.04)]",
  badge: "mb-3 inline-block w-fit rounded-full px-3 py-1 text-xs font-semibold text-[#6366F1] shadow-[inset_2px_2px_5px_rgba(163,177,198,0.45),inset_-2px_-2px_5px_rgba(255,255,255,0.7)] dark:text-[#818CF8] dark:shadow-[inset_2px_2px_5px_rgba(0,0,0,0.5),inset_-2px_-2px_5px_rgba(255,255,255,0.03)]",
  name: "text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400",
  priceRow: "mb-1 mt-2 flex items-baseline gap-1",
  price: "text-4xl font-bold tracking-tight text-slate-700 dark:text-slate-100",
  period: "text-sm text-slate-500 dark:text-slate-400",
  description: "mb-6 text-sm text-slate-500 dark:text-slate-400",
  features: "mb-6 flex flex-1 flex-col gap-3",
  feature: "flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300",
  check: "mt-0.5 shrink-0 text-[#6366F1] dark:text-[#818CF8]",
  cta: "w-full rounded-2xl py-3 text-center text-sm font-semibold text-slate-600 shadow-[3px_3px_6px_rgba(163,177,198,0.4),-3px_-3px_6px_rgba(255,255,255,0.7)] transition-shadow hover:shadow-[2px_2px_4px_rgba(163,177,198,0.35),-2px_-2px_4px_rgba(255,255,255,0.6)] active:shadow-[inset_2px_2px_4px_rgba(163,177,198,0.4),inset_-2px_-2px_4px_rgba(255,255,255,0.6)] dark:text-slate-300 dark:shadow-[3px_3px_6px_rgba(0,0,0,0.5),-3px_-3px_6px_rgba(255,255,255,0.04)] dark:hover:shadow-[2px_2px_4px_rgba(0,0,0,0.4),-2px_-2px_4px_rgba(255,255,255,0.03)] dark:active:shadow-[inset_2px_2px_4px_rgba(0,0,0,0.5),inset_-2px_-2px_4px_rgba(255,255,255,0.03)]",
  ctaFeatured: "w-full rounded-2xl py-3 text-center text-sm font-semibold text-[#6366F1] shadow-[3px_3px_6px_rgba(163,177,198,0.4),-3px_-3px_6px_rgba(255,255,255,0.7)] transition-shadow hover:shadow-[2px_2px_4px_rgba(163,177,198,0.35),-2px_-2px_4px_rgba(255,255,255,0.6)] active:shadow-[inset_2px_2px_4px_rgba(163,177,198,0.4),inset_-2px_-2px_4px_rgba(255,255,255,0.6)] dark:text-[#818CF8] dark:shadow-[3px_3px_6px_rgba(0,0,0,0.5),-3px_-3px_6px_rgba(255,255,255,0.04)] dark:hover:shadow-[2px_2px_4px_rgba(0,0,0,0.4),-2px_-2px_4px_rgba(255,255,255,0.03)] dark:active:shadow-[inset_2px_2px_4px_rgba(0,0,0,0.5),inset_-2px_-2px_4px_rgba(255,255,255,0.03)]",
};

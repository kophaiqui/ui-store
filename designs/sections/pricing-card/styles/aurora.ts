import type { PricingCardStyleConfig } from "./default";
export type { PricingCardStyleConfig };

export const auroraStyle: PricingCardStyleConfig = {
  card: "flex w-full max-w-sm flex-col rounded-2xl border border-indigo-400/15 bg-indigo-950/40 p-6 backdrop-blur-sm shadow-[0_0_30px_rgba(45,212,191,0.08),0_8px_32px_rgba(0,0,0,0.5)]",
  featured: "border-teal-400/40 shadow-[0_0_40px_rgba(45,212,191,0.18),0_12px_40px_rgba(0,0,0,0.5)]",
  badge: "mb-3 inline-block w-fit rounded-full bg-gradient-to-r from-teal-500 via-indigo-500 to-violet-500 px-2.5 py-0.5 text-xs font-semibold text-white",
  name: "text-sm font-semibold uppercase tracking-wide text-teal-300",
  priceRow: "mb-1 mt-2 flex items-baseline gap-1",
  price: "bg-gradient-to-r from-teal-200 to-violet-300 bg-clip-text text-4xl font-bold tracking-tight text-transparent",
  period: "text-sm text-indigo-200/60",
  description: "mb-6 text-sm text-indigo-200/70",
  features: "mb-6 flex flex-1 flex-col gap-2.5",
  feature: "flex items-start gap-2 text-sm text-indigo-100/90",
  check: "mt-0.5 shrink-0 text-teal-300",
  cta: "w-full rounded-xl border border-indigo-400/25 py-2.5 text-center text-sm font-semibold text-indigo-100 transition-colors hover:border-teal-400/40 hover:text-teal-300",
  ctaFeatured: "w-full rounded-xl bg-gradient-to-r from-teal-500 via-indigo-500 to-violet-500 py-2.5 text-center text-sm font-semibold text-white shadow-[0_0_20px_rgba(45,212,191,0.3)] transition-shadow hover:shadow-[0_0_28px_rgba(45,212,191,0.45)]",
};

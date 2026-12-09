import type { PricingCardStyleConfig } from "./default";
export type { PricingCardStyleConfig };

export const pixelStyle: PricingCardStyleConfig = {
  card: "flex w-full max-w-sm flex-col border-4 border-[#ef476f] bg-[#0d0d12] p-6 font-mono shadow-[6px_6px_0_0_#000]",
  featured: "border-[#06d6a0] shadow-[6px_6px_0_0_#000,10px_10px_0_0_#ef476f]",
  badge: "mb-3 inline-block w-fit bg-[#06d6a0] px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-black",
  name: "text-xs font-bold uppercase tracking-widest text-[#06d6a0]",
  priceRow: "mb-1 mt-3 flex items-baseline gap-1",
  price: "text-4xl font-bold tracking-wider text-white [text-shadow:3px_3px_0_#ef476f]",
  period: "text-xs uppercase text-zinc-500",
  description: "mb-6 text-xs leading-relaxed text-zinc-400",
  features: "mb-6 flex flex-1 flex-col gap-2.5",
  feature: "flex items-start gap-2 text-xs uppercase tracking-wide text-zinc-200",
  check: "mt-0.5 shrink-0 text-[#06d6a0]",
  cta: "w-full border-4 border-[#06d6a0] py-2.5 text-center text-xs font-bold uppercase tracking-wider text-[#06d6a0] transition-all duration-100 hover:bg-[#06d6a0] hover:text-black",
  ctaFeatured: "w-full bg-[#ef476f] py-2.5 text-center text-xs font-bold uppercase tracking-wider text-black shadow-[4px_4px_0_0_#000] transition-all duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#000]",
};

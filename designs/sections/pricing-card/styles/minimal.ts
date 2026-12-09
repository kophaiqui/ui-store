import type { PricingCardStyleConfig } from "./default";
export type { PricingCardStyleConfig };

export const minimalStyle: PricingCardStyleConfig = {
  card: "flex w-full max-w-sm flex-col border border-border bg-transparent p-6 transition-colors duration-150",
  featured: "border-2 border-foreground/60",
  badge: "mb-3 inline-block w-fit border border-foreground px-2 py-0.5 text-xs uppercase tracking-widest text-foreground",
  name: "text-xs uppercase tracking-[0.2em] text-muted-foreground",
  priceRow: "mb-1 mt-3 flex items-baseline gap-1",
  price: "text-4xl font-light tracking-tight text-foreground",
  period: "text-sm text-muted-foreground",
  description: "mb-6 text-sm text-muted-foreground",
  features: "mb-6 flex flex-1 flex-col gap-2.5",
  feature: "flex items-start gap-2 text-sm text-foreground/90",
  check: "mt-0.5 shrink-0 text-foreground",
  cta: "w-full border border-border py-2.5 text-center text-sm text-foreground transition-colors duration-150 hover:border-foreground",
  ctaFeatured: "w-full border border-foreground bg-foreground py-2.5 text-center text-sm text-background transition-opacity duration-150 hover:opacity-85",
};

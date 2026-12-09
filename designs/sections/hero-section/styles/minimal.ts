import type { HeroSectionStyleConfig } from "./default";
export type { HeroSectionStyleConfig };

export const minimalStyle: HeroSectionStyleConfig = {
  section: "relative overflow-hidden px-6 py-28",
  backgrounds: {
    none: "",
    gradient: "bg-gradient-to-b from-foreground/[0.04] to-transparent",
    grid: "bg-[linear-gradient(rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.04)_1px,transparent_1px)] bg-[size:48px_48px] dark:bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]",
  },
  aligns: {
    left: "mx-auto max-w-3xl text-left",
    center: "mx-auto max-w-2xl text-center",
  },
  eyebrow: "mb-6 inline-block text-xs uppercase tracking-[0.2em] text-muted-foreground",
  title: "mb-6 text-4xl font-light tracking-tight text-foreground sm:text-5xl",
  description: "mb-10 text-base leading-relaxed text-muted-foreground",
  ctas: "flex flex-wrap items-center gap-4",
  primaryCta: "border border-foreground bg-transparent px-6 py-3 text-sm text-foreground transition-colors duration-150 hover:bg-foreground hover:text-background",
  secondaryCta: "px-2 py-3 text-sm text-muted-foreground underline underline-offset-4 transition-colors duration-150 hover:text-foreground",
};

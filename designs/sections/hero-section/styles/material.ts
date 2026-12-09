import type { HeroSectionStyleConfig } from "./default";
export type { HeroSectionStyleConfig };

export const materialStyle: HeroSectionStyleConfig = {
  section: "relative overflow-hidden px-6 py-24",
  backgrounds: {
    none: "",
    gradient: "bg-gradient-to-b from-violet-200/70 via-violet-50/40 to-transparent dark:from-violet-800/30 dark:via-violet-950/20",
    grid: "bg-[linear-gradient(rgba(103,80,164,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(103,80,164,0.08)_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(rgba(196,181,253,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(196,181,253,0.08)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]",
  },
  aligns: {
    left: "mx-auto max-w-3xl text-left",
    center: "mx-auto max-w-2xl text-center",
  },
  eyebrow: "mb-4 inline-block rounded-full bg-violet-200 px-3.5 py-1 text-xs font-medium tracking-wide text-violet-900 dark:bg-violet-800/50 dark:text-violet-100",
  title: "mb-5 text-4xl font-normal tracking-tight text-violet-950 sm:text-5xl dark:text-violet-50",
  description: "mb-8 text-lg leading-relaxed text-violet-900/70 dark:text-violet-100/70",
  ctas: "flex flex-wrap items-center gap-3",
  primaryCta: "rounded-full bg-violet-600 px-7 py-3 text-sm font-medium text-white shadow-[0_1px_3px_rgba(103,80,164,0.3),0_1px_2px_rgba(103,80,164,0.2)] transition-all hover:bg-violet-700 hover:shadow-[0_2px_6px_rgba(103,80,164,0.35),0_1px_3px_rgba(103,80,164,0.25)] dark:bg-violet-500 dark:hover:bg-violet-400",
  secondaryCta: "rounded-full border border-violet-300 px-7 py-3 text-sm font-medium text-violet-700 transition-colors hover:bg-violet-100 dark:border-violet-700 dark:text-violet-200 dark:hover:bg-violet-900/40",
};

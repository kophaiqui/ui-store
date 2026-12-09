import type { HeroSectionStyleConfig } from "./default";
export type { HeroSectionStyleConfig };

export const neobrutalismStyle: HeroSectionStyleConfig = {
  section: "relative overflow-hidden px-6 py-24",
  backgrounds: {
    none: "",
    gradient: "bg-yellow-200/60 dark:bg-yellow-300/10",
    grid: "bg-[linear-gradient(#09090b_1px,transparent_1px),linear-gradient(90deg,#09090b_1px,transparent_1px)] bg-[size:40px_40px] dark:bg-[linear-gradient(rgba(255,255,255,0.25)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.25)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(0,0,0,0.25),transparent)]",
  },
  aligns: {
    left: "mx-auto max-w-3xl text-left",
    center: "mx-auto max-w-2xl text-center",
  },
  eyebrow: "mb-5 inline-block -rotate-2 border-2 border-zinc-950 bg-pink-300 px-3 py-1 text-xs font-black uppercase tracking-widest text-zinc-950 shadow-[3px_3px_0px_0px_#09090b] dark:border-white dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,0.7)]",
  title: "mb-5 text-4xl font-black uppercase leading-[1.05] tracking-tight text-zinc-950 sm:text-6xl dark:text-white",
  description: "mb-8 text-lg font-medium leading-relaxed text-zinc-800 dark:text-zinc-200",
  ctas: "flex flex-wrap items-center gap-4",
  primaryCta: "border-2 border-zinc-950 bg-yellow-300 px-6 py-3 text-sm font-bold text-zinc-950 shadow-[4px_4px_0px_0px_#09090b] transition-all duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#09090b] dark:border-white dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.7)] dark:hover:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.7)]",
  secondaryCta: "border-2 border-zinc-950 bg-white px-6 py-3 text-sm font-bold text-zinc-950 shadow-[4px_4px_0px_0px_#09090b] transition-all duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#09090b] dark:border-white dark:bg-[#111111] dark:text-white dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.7)] dark:hover:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.7)]",
};

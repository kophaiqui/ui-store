import type { HeroSectionStyleConfig } from "./default";
export type { HeroSectionStyleConfig };

export const neumorphismStyle: HeroSectionStyleConfig = {
  section: "relative overflow-hidden bg-[#e8ecf1] px-6 py-24 dark:bg-[#1E293B]",
  backgrounds: {
    none: "",
    gradient: "bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgba(129,140,248,0.18),transparent_70%)]",
    grid: "bg-[linear-gradient(rgba(163,177,198,0.25)_1px,transparent_1px),linear-gradient(90deg,rgba(163,177,198,0.25)_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]",
  },
  aligns: {
    left: "mx-auto max-w-3xl text-left",
    center: "mx-auto max-w-2xl text-center",
  },
  eyebrow: "mb-5 inline-block rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-slate-500 shadow-[inset_3px_3px_6px_rgba(163,177,198,0.45),inset_-3px_-3px_6px_rgba(255,255,255,0.7)] dark:text-slate-400 dark:shadow-[inset_3px_3px_6px_rgba(0,0,0,0.5),inset_-3px_-3px_6px_rgba(255,255,255,0.03)]",
  title: "mb-5 text-4xl font-bold tracking-tight text-slate-700 sm:text-5xl dark:text-slate-100",
  description: "mb-9 text-lg leading-relaxed text-slate-500 dark:text-slate-400",
  ctas: "flex flex-wrap items-center gap-5",
  primaryCta: "rounded-2xl px-7 py-3 text-sm font-semibold text-[#6366F1] shadow-[6px_6px_12px_rgba(163,177,198,0.5),-6px_-6px_12px_rgba(255,255,255,0.7)] transition-shadow hover:shadow-[4px_4px_8px_rgba(163,177,198,0.4),-4px_-4px_8px_rgba(255,255,255,0.6)] active:shadow-[inset_3px_3px_7px_rgba(163,177,198,0.4),inset_-3px_-3px_7px_rgba(255,255,255,0.6)] dark:text-[#818CF8] dark:shadow-[6px_6px_12px_rgba(0,0,0,0.5),-6px_-6px_12px_rgba(255,255,255,0.03)] dark:hover:shadow-[4px_4px_8px_rgba(0,0,0,0.4),-4px_-4px_8px_rgba(255,255,255,0.02)] dark:active:shadow-[inset_3px_3px_7px_rgba(0,0,0,0.5),inset_-3px_-3px_7px_rgba(255,255,255,0.02)]",
  secondaryCta: "rounded-2xl px-7 py-3 text-sm font-semibold text-slate-500 shadow-[inset_3px_3px_7px_rgba(163,177,198,0.4),inset_-3px_-3px_7px_rgba(255,255,255,0.6)] transition-colors hover:text-slate-700 dark:text-slate-400 dark:shadow-[inset_3px_3px_7px_rgba(0,0,0,0.4),inset_-3px_-3px_7px_rgba(255,255,255,0.02)] dark:hover:text-slate-200",
};

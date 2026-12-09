import type { HeroSectionStyleConfig } from "./default";
export type { HeroSectionStyleConfig };

export const glassStyle: HeroSectionStyleConfig = {
  section: "relative overflow-hidden px-6 py-24",
  backgrounds: {
    none: "",
    gradient: "bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgba(14,165,233,0.18),rgba(139,92,246,0.10)_50%,transparent_80%)] dark:bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgba(56,189,248,0.22),rgba(139,92,246,0.14)_50%,transparent_80%)]",
    grid: "bg-[linear-gradient(rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]",
  },
  aligns: {
    left: "mx-auto max-w-3xl text-left",
    center: "mx-auto max-w-2xl text-center",
  },
  eyebrow: "mb-4 inline-block rounded-full border border-black/10 bg-black/4 px-3 py-1 text-xs font-medium uppercase tracking-widest text-foreground/70 backdrop-blur-xl dark:border-white/15 dark:bg-white/8",
  title: "mb-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl",
  description: "mb-8 text-lg leading-relaxed text-foreground/65",
  ctas: "flex flex-wrap items-center gap-3",
  primaryCta: "rounded-2xl border border-sky-500/30 bg-sky-500/15 px-6 py-3 text-sm font-semibold text-sky-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.30),0_2px_4px_rgba(0,0,0,0.08)] backdrop-blur-xl transition-colors hover:border-sky-500/45 hover:bg-sky-500/25 dark:border-sky-400/35 dark:bg-sky-400/20 dark:text-sky-200 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_0_12px_rgba(56,189,248,0.18),0_2px_8px_rgba(0,0,0,0.35)] dark:hover:border-sky-400/50 dark:hover:bg-sky-400/30",
  secondaryCta: "rounded-2xl border border-black/10 bg-black/4 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur-xl transition-colors hover:border-black/15 hover:bg-black/6 dark:border-white/10 dark:bg-white/5 dark:hover:border-white/20 dark:hover:bg-white/8",
};

import type { HeroSectionStyleConfig } from "./default";
export type { HeroSectionStyleConfig };

export const gradientStyle: HeroSectionStyleConfig = {
  section: "relative overflow-hidden px-6 py-24",
  backgrounds: {
    none: "",
    gradient: "bg-gradient-to-br from-[#7C3AED]/12 via-[#EC4899]/10 to-transparent dark:from-fuchsia-500/15 dark:via-pink-500/10",
    grid: "bg-[linear-gradient(rgba(124,58,237,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(124,58,237,0.08)_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(rgba(217,70,239,0.10)_1px,transparent_1px),linear-gradient(90deg,rgba(217,70,239,0.10)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]",
  },
  aligns: {
    left: "mx-auto max-w-3xl text-left",
    center: "mx-auto max-w-2xl text-center",
  },
  eyebrow: "mb-4 inline-block rounded-full border border-[#7C3AED]/25 bg-[#7C3AED]/8 px-3 py-1 text-xs font-medium uppercase tracking-widest text-[#7C3AED] dark:border-fuchsia-500/30 dark:bg-fuchsia-500/10 dark:text-fuchsia-300",
  title: "mb-5 bg-gradient-to-r from-[#7C3AED] to-[#EC4899] bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl dark:from-fuchsia-400 dark:to-pink-400",
  description: "mb-8 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400",
  ctas: "flex flex-wrap items-center gap-3",
  primaryCta: "rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#EC4899] px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_15px_rgba(124,58,237,0.2)] transition-all hover:from-[#6D28D9] hover:to-[#DB2777] hover:shadow-[0_4px_20px_rgba(124,58,237,0.3)] dark:from-fuchsia-600 dark:to-pink-500 dark:shadow-[0_4px_15px_rgba(217,70,239,0.25)] dark:hover:from-fuchsia-500 dark:hover:to-pink-400",
  secondaryCta: "rounded-xl border border-[#7C3AED]/25 bg-white px-6 py-3 text-sm font-semibold text-[#7C3AED] transition-colors hover:border-[#7C3AED]/40 hover:bg-[#7C3AED]/5 dark:border-fuchsia-500/30 dark:bg-zinc-900 dark:text-fuchsia-300 dark:hover:border-fuchsia-500/50 dark:hover:bg-fuchsia-500/10",
};

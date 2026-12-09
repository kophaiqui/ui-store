import type { HeroSectionStyleConfig } from "./default";
export type { HeroSectionStyleConfig };

export const terminalStyle: HeroSectionStyleConfig = {
  section: "relative overflow-hidden px-6 py-24 font-mono",
  backgrounds: {
    none: "",
    gradient: "bg-gradient-to-b from-[#16A34A]/12 via-transparent to-transparent dark:from-[#22C55E]/14",
    grid: "bg-[linear-gradient(rgba(22,163,74,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(22,163,74,0.14)_1px,transparent_1px)] bg-[size:24px_24px] dark:bg-[linear-gradient(rgba(34,197,94,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.14)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]",
  },
  aligns: {
    left: "mx-auto max-w-3xl text-left",
    center: "mx-auto max-w-2xl text-center",
  },
  eyebrow: "mb-5 inline-block rounded-sm border border-[#16A34A] px-2.5 py-1 text-xs text-[#16A34A] before:content-['[_'] after:content-['_]'] dark:border-[#22C55E] dark:text-[#22C55E]",
  title: "mb-5 text-3xl font-bold tracking-tight text-zinc-900 after:ml-1 after:inline-block after:h-[0.9em] after:w-[0.5em] after:translate-y-[0.1em] after:animate-pulse after:bg-[#16A34A] after:content-[''] sm:text-5xl dark:text-zinc-100 dark:after:bg-[#22C55E]",
  description: "mb-8 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400",
  ctas: "flex flex-wrap items-center gap-3",
  primaryCta: "rounded-sm border border-[#16A34A] bg-[#16A34A] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:border-[#15803D] hover:bg-[#15803D] dark:border-[#22C55E] dark:bg-[#22C55E] dark:text-black dark:shadow-[0_0_8px_rgba(34,197,94,0.35)] dark:hover:border-[#16A34A] dark:hover:bg-[#16A34A]",
  secondaryCta: "rounded-sm border border-[#16A34A] px-5 py-2.5 text-sm font-bold text-[#16A34A] transition-all hover:bg-[#16A34A]/10 hover:shadow-[0_0_12px_rgba(22,163,74,0.2)] dark:border-[#22C55E] dark:text-[#22C55E] dark:hover:bg-[#22C55E]/10 dark:hover:shadow-[0_0_12px_rgba(34,197,94,0.2)]",
};

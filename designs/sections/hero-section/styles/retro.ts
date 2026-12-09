import type { HeroSectionStyleConfig } from "./default";
export type { HeroSectionStyleConfig };

export const retroStyle: HeroSectionStyleConfig = {
  section: "relative overflow-hidden px-6 py-24",
  backgrounds: {
    none: "",
    gradient: "bg-gradient-to-b from-[#e8743b]/20 via-[#fdf6e3]/0 to-transparent dark:from-[#A78BFA]/20",
    grid: "bg-[linear-gradient(rgba(61,36,16,0.10)_1px,transparent_1px),linear-gradient(90deg,rgba(61,36,16,0.10)_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(rgba(167,139,250,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(167,139,250,0.14)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]",
  },
  aligns: {
    left: "mx-auto max-w-3xl text-left",
    center: "mx-auto max-w-2xl text-center",
  },
  eyebrow: "mb-5 inline-block rounded-sm border-2 border-[#3d2410] bg-[#fdf6e3] px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#3d2410] shadow-[2px_2px_0px_0px_#3d2410] dark:border-[#A78BFA] dark:bg-[#161324] dark:text-[#A78BFA] dark:shadow-[2px_2px_0px_0px_#A78BFA]",
  title: "mb-5 font-serif text-4xl font-bold tracking-tight text-[#3d2410] sm:text-5xl dark:text-[#F5F3FF]",
  description: "mb-8 text-lg leading-relaxed text-[#3d2410]/75 dark:text-[#F5F3FF]/70",
  ctas: "flex flex-wrap items-center gap-4",
  primaryCta: "rounded-sm border-2 border-[#3d2410] bg-[#e8743b] px-6 py-3 text-sm font-bold text-[#2c1a0e] shadow-[4px_4px_0px_0px_#3d2410] transition-all duration-150 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#3d2410] dark:border-[#A78BFA] dark:bg-[#A78BFA] dark:text-[#F5F3FF] dark:shadow-[4px_4px_0px_0px_#A78BFA] dark:hover:shadow-[2px_2px_0px_0px_#A78BFA]",
  secondaryCta: "rounded-sm border-2 border-[#3d2410] bg-[#fdf6e3] px-6 py-3 text-sm font-bold text-[#3d2410] shadow-[4px_4px_0px_0px_#3d2410] transition-all duration-150 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#3d2410] dark:border-[#A78BFA] dark:bg-[#161324] dark:text-[#A78BFA] dark:shadow-[4px_4px_0px_0px_#A78BFA] dark:hover:shadow-[2px_2px_0px_0px_#A78BFA]",
};

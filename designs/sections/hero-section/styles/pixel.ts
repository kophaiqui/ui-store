import type { HeroSectionStyleConfig } from "./default";
export type { HeroSectionStyleConfig };

export const pixelStyle: HeroSectionStyleConfig = {
  section: "relative overflow-hidden bg-[#0d0d12] px-6 py-24 font-mono",
  backgrounds: {
    none: "",
    gradient: "bg-gradient-to-b from-[#ef476f]/20 via-[#ef476f]/5 to-transparent",
    grid: "bg-[linear-gradient(rgba(6,214,160,0.18)_2px,transparent_2px),linear-gradient(90deg,rgba(6,214,160,0.18)_2px,transparent_2px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]",
  },
  aligns: {
    left: "mx-auto max-w-3xl text-left",
    center: "mx-auto max-w-2xl text-center",
  },
  eyebrow: "mb-5 inline-block border-4 border-[#06d6a0] px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#06d6a0]",
  title: "mb-5 text-3xl font-bold uppercase leading-tight tracking-wider text-white sm:text-5xl [text-shadow:4px_4px_0_#ef476f]",
  description: "mb-8 text-sm leading-relaxed text-zinc-400 sm:text-base",
  ctas: "flex flex-wrap items-center gap-4",
  primaryCta: "bg-[#ef476f] px-6 py-3 text-xs font-bold uppercase tracking-wider text-black shadow-[4px_4px_0_0_#000] transition-all duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#000]",
  secondaryCta: "border-4 border-[#06d6a0] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#06d6a0] transition-all duration-100 hover:bg-[#06d6a0] hover:text-black",
};

import type { HeroSectionStyleConfig } from "./default";
export type { HeroSectionStyleConfig };

export const auroraStyle: HeroSectionStyleConfig = {
  section: "relative overflow-hidden bg-[#0b0820] px-6 py-24",
  backgrounds: {
    none: "",
    gradient: "bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgba(45,212,191,0.22),rgba(99,102,241,0.14)_45%,transparent_75%)]",
    grid: "bg-[linear-gradient(rgba(129,140,248,0.10)_1px,transparent_1px),linear-gradient(90deg,rgba(129,140,248,0.10)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]",
  },
  aligns: {
    left: "mx-auto max-w-3xl text-left",
    center: "mx-auto max-w-2xl text-center",
  },
  eyebrow: "mb-4 inline-block rounded-full border border-teal-400/30 bg-teal-400/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-teal-300",
  title: "mb-5 bg-gradient-to-r from-teal-200 via-indigo-200 to-violet-300 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl",
  description: "mb-8 text-lg leading-relaxed text-indigo-200/75",
  ctas: "flex flex-wrap items-center gap-3",
  primaryCta: "rounded-xl bg-gradient-to-r from-teal-500 via-indigo-500 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(45,212,191,0.3)] transition-shadow hover:shadow-[0_0_28px_rgba(45,212,191,0.45)]",
  secondaryCta: "rounded-xl border border-indigo-400/25 bg-indigo-950/40 px-6 py-3 text-sm font-semibold text-indigo-100 backdrop-blur-sm transition-colors hover:border-teal-400/40 hover:text-teal-300",
};

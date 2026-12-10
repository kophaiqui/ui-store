export type BadgeVariant = "solid" | "soft" | "outline";
export type BadgeColor = "default" | "emerald" | "red" | "amber" | "blue" | "violet";
export type BadgeSize = "sm" | "md" | "lg";

export type BadgeStyleConfig = {
  base: string;
  sizes: Record<BadgeSize, string>;
  rounded: string;
  square: string;
  colors: Record<BadgeColor, Record<BadgeVariant, string>>;
  dotColors: Record<BadgeColor, string>;
};

export const defaultStyle: BadgeStyleConfig = {
  base: "inline-flex items-center font-medium leading-none",
  sizes: {
    sm: "h-4 px-1.5 text-[10px] gap-1",
    md: "h-5 px-2 text-xs gap-1",
    lg: "h-6 px-2.5 text-xs gap-1.5",
  },
  rounded: "rounded-full",
  square:  "rounded-md",
  colors: {
    default: {
      solid:   "bg-primary text-primary-foreground",
      soft:    "bg-muted text-muted-foreground",
      outline: "border border-border text-muted-foreground",
    },
    emerald: {
      solid:   "bg-emerald-500 text-white",
      soft:    "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
      outline: "border border-emerald-500/40 text-emerald-700 dark:text-emerald-400",
    },
    red: {
      solid:   "bg-red-500 text-white",
      soft:    "bg-red-500/15 text-red-700 dark:text-red-400",
      outline: "border border-red-500/40 text-red-700 dark:text-red-400",
    },
    amber: {
      solid:   "bg-amber-500 text-white",
      soft:    "bg-amber-500/15 text-amber-700 dark:text-amber-400",
      outline: "border border-amber-500/40 text-amber-700 dark:text-amber-400",
    },
    blue: {
      solid:   "bg-blue-500 text-white",
      soft:    "bg-blue-500/15 text-blue-700 dark:text-blue-400",
      outline: "border border-blue-500/40 text-blue-700 dark:text-blue-400",
    },
    violet: {
      solid:   "bg-violet-500 text-white",
      soft:    "bg-violet-500/15 text-violet-700 dark:text-violet-400",
      outline: "border border-violet-500/40 text-violet-700 dark:text-violet-400",
    },
  },
  dotColors: {
    default: "bg-zinc-400",
    emerald: "bg-emerald-400",
    red:     "bg-red-400",
    amber:   "bg-amber-400",
    blue:    "bg-blue-400",
    violet:  "bg-violet-400",
  },
};

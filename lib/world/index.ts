import { getAllStyles, getAllFonts, type StyleMeta } from "@/lib/registry";

/** Variable names here match app/globals.css and the Theme Configurator. */
export type WorldTokens = Record<string, string>;

export type WorldMeta = {
  tokens: { light: WorldTokens; dark: WorldTokens };
  typography: { heading: string; body: string };
};

export const DEFAULT_WORLD = "default";
export const WORLD_STORAGE_KEY = "tou-world";

export type WorldInfo = {
  id: string;
  name: string;
  accent: string;
  darkOnly: boolean;
  hasWorld: boolean;
};

/** Every available style, in registry order. */
export function getWorlds(): WorldInfo[] {
  return Object.entries(getAllStyles())
    .filter(([, s]) => s.status === "available")
    .map(([id, s]) => ({
      id,
      name: s.name,
      accent: s.accent,
      darkOnly: s.modes === "dark",
      hasWorld: !!s.world,
    }));
}

const SIDEBAR_FROM: Record<string, string> = {
  sidebar: "card",
  "sidebar-foreground": "foreground",
  "sidebar-primary": "primary",
  "sidebar-primary-foreground": "primary-foreground",
  "sidebar-accent": "accent",
  "sidebar-accent-foreground": "accent-foreground",
  "sidebar-border": "border",
  "sidebar-ring": "ring",
};

const FALLBACK: Record<string, string> = {
  "sans-serif": "system-ui, sans-serif",
  serif: "Georgia, serif",
  monospace: "ui-monospace, Menlo, monospace",
  display: "system-ui, sans-serif",
};

function fontStack(slug: string): string {
  const font = getAllFonts()[slug];
  return `var(--font-w-${slug}), ${FALLBACK[font?.category ?? "sans-serif"]}`;
}

function declarations(tokens: WorldTokens, meta: WorldMeta): string {
  const out: Record<string, string> = { ...tokens };
  for (const [side, from] of Object.entries(SIDEBAR_FROM)) {
    if (!(side in out) && from in out) out[side] = out[from];
  }
  // A world has one accent: the secondary and tertiary chrome accents follow it unless set.
  if ("brand" in out) {
    out["brand-2"] ??= out.brand;
    out["brand-2-text"] ??= out["brand-text"] ?? out.brand;
    out["brand-3"] ??= out.brand;
    out["brand-3-text"] ??= out["brand-text"] ?? out.brand;
    out["brand-fg"] ??= out["primary-foreground"];
  }
  out["font-sans"] = fontStack(meta.typography.body);
  out["world-display-font"] = fontStack(meta.typography.heading);
  return Object.entries(out)
    .map(([k, v]) => `--${k}:${v};`)
    .join("");
}

/**
 * One CSS block per world. Light rules sit on `:root[data-world]`, dark rules on
 * `:root.dark[data-world]`, so they beat the plain `:root` and `.dark` defaults
 * in app/globals.css without needing !important.
 */
export function buildWorldCss(styles: Record<string, StyleMeta> = getAllStyles()): string {
  let css = "";
  for (const [id, style] of Object.entries(styles)) {
    if (!style.world) continue;
    css += `:root[data-world="${id}"]{${declarations(style.world.tokens.light, style.world)}}`;
    css += `:root.dark[data-world="${id}"]{${declarations(style.world.tokens.dark, style.world)}}`;
  }
  return css;
}

/**
 * Runs in <head> before first paint: picks the world from the URL, else from
 * localStorage, and sets `data-world` (and `dark` for dark-only worlds).
 */
export function worldBootScript(): string {
  const worlds = getWorlds();
  const ids = worlds.map((w) => w.id);
  const darkOnly = worlds.filter((w) => w.darkOnly).map((w) => w.id);
  return `(function(){try{var ids=${JSON.stringify(ids)},dark=${JSON.stringify(darkOnly)};var m=location.pathname.match(/^\\/(?:components\\/[^/]+|style)\\/([^/]+)/);var w=m&&ids.indexOf(m[1])>-1?m[1]:localStorage.getItem(${JSON.stringify(WORLD_STORAGE_KEY)});if(ids.indexOf(w)<0)w=${JSON.stringify(DEFAULT_WORLD)};var d=document.documentElement;d.dataset.world=w;if(dark.indexOf(w)>-1)d.classList.add("dark")}catch(e){}})();`;
}

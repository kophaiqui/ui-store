"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { DEFAULT_WORLD, WORLD_STORAGE_KEY, type WorldInfo } from "@/lib/world";

type WorldContextValue = {
  world: string;
  worlds: WorldInfo[];
  current: WorldInfo;
  setWorld: (id: string) => void;
};

const WorldContext = createContext<WorldContextValue | null>(null);

// /components/button/terminal and /style/terminal carry the world in the URL.
const URL_WORLD = /^\/(?:components\/[^/]+|style)\/([^/]+)/;

// `data-world` on <html> is the source of truth: the boot script in <head> sets it
// before first paint, and React just reads it back.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-world"] });
  return () => observer.disconnect();
}
const getSnapshot = () => document.documentElement.dataset.world ?? DEFAULT_WORLD;
const getServerSnapshot = () => DEFAULT_WORLD;

export function WorldProvider({ worlds, children }: { worlds: WorldInfo[]; children: React.ReactNode }) {
  const pathname = usePathname();
  const world = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setWorld = useCallback(
    (id: string) => {
      if (!worlds.some((w) => w.id === id)) return;
      document.documentElement.dataset.world = id;
      try {
        localStorage.setItem(WORLD_STORAGE_KEY, id);
      } catch {}
    },
    [worlds]
  );

  // A URL that names a world wins, and becomes the saved choice.
  useEffect(() => {
    const m = pathname.match(URL_WORLD);
    if (m) setWorld(m[1]);
  }, [pathname, setWorld]);

  const value = useMemo<WorldContextValue>(
    () => ({ world, worlds, current: worlds.find((w) => w.id === world) ?? worlds[0], setWorld }),
    [world, worlds, setWorld]
  );

  return <WorldContext.Provider value={value}>{children}</WorldContext.Provider>;
}

export function useWorld(): WorldContextValue {
  const ctx = useContext(WorldContext);
  if (!ctx) throw new Error("useWorld must be used inside <WorldProvider>");
  return ctx;
}

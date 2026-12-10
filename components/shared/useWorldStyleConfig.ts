"use client";

import { useEffect, useState } from "react";
import { useWorld } from "@/components/shared/WorldProvider";

type Config = Record<string, unknown>;

/**
 * The styleConfig of a component in the world currently picked in the header.
 * Returns undefined until it loads, or when the component has no file for that world,
 * so the component falls back to its default look.
 */
export function useWorldStyleConfig(category: string, slug: string): Config | undefined {
  const { world } = useWorld();
  const key = `${category}/${slug}/${world}`;
  const [loaded, setLoaded] = useState<{ key: string; config?: Config }>();

  useEffect(() => {
    let stale = false;
    import(`@/designs/${category}/${slug}/styles/${world}`)
      .then((mod) => {
        const config = Object.values(mod).find((v) => typeof v === "object" && v !== null && !Array.isArray(v)) as Config | undefined;
        if (!stale) setLoaded({ key, config });
      })
      .catch(() => !stale && setLoaded({ key }));
    return () => {
      stale = true;
    };
  }, [category, slug, world, key]);

  return loaded?.key === key ? loaded.config : undefined;
}

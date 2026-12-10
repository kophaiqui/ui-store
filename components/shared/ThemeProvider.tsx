"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { useWorld } from "@/components/shared/WorldProvider";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { current } = useWorld();
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
      // Dark-only worlds (aurora, pixel) lock the site to dark.
      forcedTheme={current.darkOnly ? "dark" : undefined}
    >
      {children}
    </NextThemesProvider>
  );
}

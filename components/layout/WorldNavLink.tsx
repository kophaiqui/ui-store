"use client";

import { NavLink } from "@/components/layout/NavLink";
import { useWorld } from "@/components/shared/WorldProvider";

/** "World" in the header: opens the page of the world currently picked. */
export function WorldNavLink() {
  const { world } = useWorld();
  return <NavLink href={`/style/${world}`} label="World" activePrefix="/style" />;
}

"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useWorld } from "@/components/shared/WorldProvider";

/** Header control: pick the world the whole site wears. */
export function WorldPicker() {
  const { world, worlds, current, setWorld } = useWorld();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function choose(id: string) {
    setOpen(false);
    // Pages that carry the world in their URL move with it.
    const comp = pathname.match(/^\/components\/([^/]+)\/[^/]+/);
    if (comp) return router.push(`/components/${comp[1]}/${id}`);
    const style = pathname.match(/^\/style\/[^/]+(\/.*)?$/);
    if (style) return router.push(`/style/${id}${style[1] ?? ""}`);
    setWorld(id);
  }

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`World: ${current.name}. Change world`}
        className="flex items-center gap-2 rounded-full border border-border/60 bg-muted/40 py-1 pl-1.5 pr-2.5 text-sm font-medium transition-colors hover:border-border hover:bg-muted"
      >
        <span className="h-3.5 w-3.5 rounded-full border border-foreground/20" style={{ backgroundColor: current.accent }} />
        <span className="hidden md:inline">{current.name}</span>
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="World"
          className="absolute right-0 top-full z-50 mt-2 max-h-[70vh] w-56 overflow-auto rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-card"
        >
          {worlds.map((w) => (
            <li key={w.id} role="option" aria-selected={w.id === world}>
              <button
                type="button"
                onClick={() => choose(w.id)}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-sm transition-colors hover:bg-accent hover:text-accent-foreground",
                  w.id === world && "bg-accent text-accent-foreground font-medium"
                )}
              >
                <span className="h-3 w-3 shrink-0 rounded-full border border-foreground/20" style={{ backgroundColor: w.accent }} />
                <span className="flex-1">{w.name}</span>
                {w.darkOnly && <span className="text-[0.625rem] uppercase tracking-wider text-muted-foreground">dark</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

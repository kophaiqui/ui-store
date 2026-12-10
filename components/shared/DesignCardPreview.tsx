"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import type { DesignMeta } from "@/lib/registry";
import { DesignPreview } from "@/components/shared/getPreview";
import { useWorldStyleConfig } from "@/components/shared/useWorldStyleConfig";

type Props = { slug: string; meta: DesignMeta; linkBase?: string; showNew?: boolean };

export function DesignCardPreview({ slug, meta, linkBase = "/components", showNew: _showNew = false }: Props) {
  const styleConfig = useWorldStyleConfig(meta.category, slug);

  return (
    <Link
      href={`${linkBase}/${slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border/60 bg-card shadow-card transition-all hover:border-border hover:shadow-[0_6px_24px_rgba(0,0,0,0.13)]"
    >
      {/* Preview area */}
      <div className="relative flex h-[160px] shrink-0 items-center justify-center overflow-hidden bg-[var(--preview-bg)] px-6 py-8">
        {/* Dot grid */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle, var(--preview-dot) 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        />
        {/* Edge vignette */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse 70% 70% at 50% 50%, transparent 20%, var(--preview-vignette) 100%)" }}
        />
        <div className={cn("relative pointer-events-none select-none", meta.previewClass)}>
          <DesignPreview category={meta.category} slug={slug} loadingClass="h-24" {...(styleConfig ? { styleConfig } : {})} />
        </div>
      </div>

      {/* Meta */}
      <div className="border-t border-border/60 px-4 py-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">{meta.name}</span>
            </div>
            <div className="text-xs capitalize text-muted-foreground">{meta.category}</div>
          </div>
          <span className="text-xs text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
            View →
          </span>
        </div>
      </div>
    </Link>
  );
}

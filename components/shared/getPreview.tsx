"use client";

import { createElement, type ComponentType } from "react";
import dynamic from "next/dynamic";

type PreviewComponent = ComponentType<Record<string, unknown>>;

const cache = new Map<string, PreviewComponent>();

/** The lazy-loaded Component.tsx of a design, created once per design and reused. */
export function getPreview(category: string, slug: string, loadingClass = "h-16 w-32"): PreviewComponent {
  const key = `${category}/${slug}/${loadingClass}`;
  let Preview = cache.get(key);
  if (!Preview) {
    Preview = dynamic<Record<string, unknown>>(
      () =>
        import(`@/designs/${category}/${slug}/Component`)
          .then((m) => m.default ?? (() => null))
          .catch(() => () => null),
      { ssr: false, loading: () => <div className={`${loadingClass} animate-pulse rounded bg-muted/50`} /> }
    );
    cache.set(key, Preview);
  }
  return Preview;
}

/** Renders a design's Component.tsx. Props (such as styleConfig) are passed straight through. */
export function DesignPreview({ category, slug, loadingClass, ...props }: { category: string; slug: string; loadingClass?: string } & Record<string, unknown>) {
  return createElement(getPreview(category, slug, loadingClass), props);
}

import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  getAllStyles,
  getStyle,
  getDesignsByStyle,
  getAllCategories,
  getAllFonts,
  type StyleMode,
  type StyleMeta,
} from "@/lib/registry";
import { StyleComponentCard } from "@/components/shared/StyleComponentCard";
import { StyleDemo } from "@/components/shared/StyleDemo";
import { DownloadStyleButton } from "@/components/shared/DownloadStyleButton";

type Props = { params: Promise<{ style: string }> };

export function generateStaticParams() {
  return Object.keys(getAllStyles()).map((style) => ({ style }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { style } = await params;
  const meta = getStyle(style);
  if (!meta) return {};
  return { title: `${meta.name} style`, description: meta.description };
}

export default async function StyleDetailPage({ params }: Props) {
  const { style } = await params;
  const meta = getStyle(style);
  if (!meta) notFound();

  if (meta.status !== "available") {
    return <ComingSoon id={style} name={meta.name} description={meta.description} />;
  }

  const designs = getDesignsByStyle(style);
  const categories = getAllCategories().filter((cat) =>
    Object.values(designs).some((d) => d.category === cat)
  );
  const total = Object.keys(designs).length;

  // Load all style configs in parallel so cards render with the correct style
  const styleConfigEntries = await Promise.all(
    Object.entries(designs).map(async ([slug, m]) => {
      if (style === "default") return [slug, undefined] as const;
      try {
        const mod = await import(`@/designs/${m.category}/${slug}/styles/${style}`);
        return [slug, mod[`${style}Style`] as Record<string, unknown>] as const;
      } catch {
        return [slug, undefined] as const;
      }
    })
  );
  const styleConfigMap = Object.fromEntries(styleConfigEntries);

  return (
    <div className="px-8 py-10">
      <Breadcrumb name={meta.name} />

      <div className="mb-12 max-w-2xl">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <h1 className="font-display text-4xl font-bold tracking-tight">{meta.name}</h1>
          {meta.modes && <StyleModeBadge modes={meta.modes} />}
        </div>
        <p className="text-[0.9375rem] leading-relaxed text-muted-foreground">{meta.description}</p>
        <p className="mt-3 text-sm text-muted-foreground">
          {total} component{total === 1 ? "" : "s"} in this style.
        </p>
        <div className="mt-5">
          <DownloadStyleButton style={style} count={total} />
        </div>
      </div>

      {meta.world && <WorldSpec world={meta.world} />}

      {categories.map((cat) => {
        const items = Object.entries(designs).filter(([, m]) => m.category === cat);
        return (
          <section key={cat} id={cat} className="mb-14 scroll-mt-24">
            <h2 className="mb-5 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              {cat}
            </h2>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {items.map(([slug, m]) => (
                <div key={slug} id={slug} className="scroll-mt-24">
                  <StyleComponentCard
                    slug={slug}
                    meta={m}
                    href={`/style/${style}/${slug}`}
                    styleConfig={styleConfigMap[slug]}
                  />
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

const SWATCHES = ["background", "card", "primary", "accent", "muted", "border"] as const;

/** Palette, font pairing and shape of the world, read straight from the registry. */
function WorldSpec({ world }: { world: NonNullable<StyleMeta["world"]> }) {
  const fonts = getAllFonts();
  const heading = fonts[world.typography.heading];
  const body = fonts[world.typography.body];
  const light = world.tokens.light;
  const dark = world.tokens.dark;
  const darkOnly = JSON.stringify(light) === JSON.stringify(dark);

  return (
    <section id="world" className="mb-14 scroll-mt-24">
      <h2 className="mb-5 text-xs font-semibold uppercase tracking-widest text-muted-foreground">World</h2>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-border/60 bg-card p-5 shadow-card lg:col-span-2">
          <p className="mb-3 text-sm font-medium">Palette</p>
          {(darkOnly ? [["Dark", dark]] : [["Light", light], ["Dark", dark]]).map(([label, tokens]) => (
            <div key={label as string} className="mb-3 last:mb-0">
              <p className="mb-1.5 text-xs text-muted-foreground">{label as string}</p>
              <ul className="flex flex-wrap gap-2">
                {SWATCHES.map((k) => (
                  <li key={k} className="flex items-center gap-2 rounded-md border border-border/60 px-2 py-1">
                    <span className="h-4 w-4 rounded-sm border border-foreground/15" style={{ background: (tokens as Record<string, string>)[k] }} />
                    <span className="font-mono text-[0.6875rem] text-muted-foreground">{k}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-border/60 bg-card p-5 shadow-card">
          <p className="mb-3 text-sm font-medium">Type and shape</p>
          <p className="font-display text-2xl font-bold leading-tight">{heading?.name ?? world.typography.heading}</p>
          <p className="mt-1 text-sm text-muted-foreground">Headings. Body is {body?.name ?? world.typography.body}.</p>
          <p className="mt-3 font-mono text-xs text-muted-foreground">radius {light.radius}</p>
        </div>
      </div>
    </section>
  );
}

function ComingSoon({ id, name, description }: { id: string; name: string; description: string }) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <Breadcrumb name={name} />

      <div className="overflow-hidden rounded-2xl border border-border/60 bg-card">
        <div className="relative h-[260px] border-b border-border/60">
          <StyleDemo style={id} />
        </div>
        <div className="px-8 py-10 text-center">
          <div className="mb-4 inline-block rounded-full border border-border/60 px-3 py-1 text-xs font-medium uppercase tracking-widest text-muted-foreground/60">
            Coming soon
          </div>
          <h1 className="mb-3 text-3xl font-bold tracking-tight">{name}</h1>
          <p className="mx-auto mb-8 max-w-md text-[0.9375rem] leading-relaxed text-muted-foreground">
            {description}
          </p>
          <Link
            href="/style"
            className="inline-block rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
          >
            ← Back to styles
          </Link>
        </div>
      </div>
    </div>
  );
}

const MODE_CONFIG: Record<StyleMode, { label: string; className: string } | null> = {
  light: { label: "Light only", className: "border-border bg-muted text-muted-foreground"   },
  dark:  { label: "Dark only",  className: "border-border bg-muted text-muted-foreground" },
  both:  null,
};

function StyleModeBadge({ modes }: { modes: StyleMode }) {
  const cfg = MODE_CONFIG[modes];
  if (!cfg) return null;
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold uppercase tracking-wider ${cfg.className}`}>
      {cfg.label}
    </span>
  );
}

function Breadcrumb({ name }: { name: string }) {
  return (
    <nav className="mb-8 flex items-center gap-1.5 text-sm text-muted-foreground">
      <Link href="/" className="transition-colors hover:text-foreground">Home</Link>
      <span className="text-border">/</span>
      <Link href="/style" className="transition-colors hover:text-foreground">Styles</Link>
      <span className="text-border">/</span>
      <span className="text-foreground">{name}</span>
    </nav>
  );
}

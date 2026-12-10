"use client";

import { useState, useMemo } from "react";
import hljs from "highlight.js/lib/core";
import tsx from "highlight.js/lib/languages/typescript";
import { Download, Check, Bot, Copy, RotateCcw, Code2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { DesignMeta, PropDef } from "@/lib/registry";
import { DesignPreview } from "@/components/shared/getPreview";

hljs.registerLanguage("typescript", tsx);

// hljs drops syntax highlighting inside JSX expression attributes {…}.
// This pass re-colors all tokens that were left unspanned.
function fixJSXHighlight(html: string): string {
  const parts = html.split(/(<\/?span[^>]*>)/);
  let depth = 0;

  const S = (cls: string, v: string) => `<span class="${cls}">${v}</span>`;

  return parts
    .map((part) => {
      if (/^<span/.test(part)) { depth++; return part; }
      if (/^<\/span/.test(part)) { depth--; return part; }
      if (depth > 0) return part;

      let out = part;

      // 1. JSX/XML tag names: <ComponentName or </ComponentName
      out = out.replace(/(&lt;\/?)([\w.:-]+)/g, (_, bracket, name) =>
        S("hljs-punctuation", bracket) +
        S(/^[A-Z]/.test(name) ? "hljs-title" : "hljs-tag", name)
      );

      // 2. Self-close /> and closing >
      out = out.replace(/\/&gt;/g, S("hljs-punctuation", "/&gt;"));
      out = out.replace(/&gt;/g,   S("hljs-punctuation", "&gt;"));

      // 3. JSX attribute names: word immediately before ={ or ="
      out = out.replace(/\b([\w-]+)(=(?:\{|&quot;))/g, (_, attr, eq) =>
        S("hljs-attr", attr) + eq
      );

      // 4. Operators: === !== && || =>
      out = out.replace(
        /(===|!==|==|!=|&amp;&amp;|\|\||=>)/g,
        S("hljs-operator", "$1")
      );

      // 5. Double-quoted strings (&quot;…&quot;)
      out = out.replace(
        /(&quot;)([^&]*)(&quot;)/g,
        (_, o, mid, c) => S("hljs-string", o + mid + c)
      );

      // 6. Template literals `…`
      out = out.replace(/(`[^`\n]*`)/g, S("hljs-string", "$1"));

      // 7. Line comments
      out = out.replace(/(\/\/[^\n]*)/g, S("hljs-comment", "$1"));

      return out;
    })
    .join("");
}

type Props = {
  slug: string;
  meta: DesignMeta;
  code: string;
  styleConfig?: Record<string, unknown>;
  variant?: string;
};

const AI_CONTRACT = `Rules for this component:
1. Every prop has a default value — nothing is hardcoded, override anything.
2. The optional \`styleConfig\` prop swaps Tailwind classes only (colors,
   borders, shadows, radius) — it never changes props, defaults, or behavior.
3. Shared types live in styles/default.ts and are re-exported from Component.tsx.

Install: copy both files below into your project at the same relative path
(e.g. designs/<category>/<slug>/Component.tsx and .../styles/default.ts).
No other setup needed beyond the Base UI + Tailwind imports already present.`;

// "\"solid\" | \"outline\"" -> ["solid", "outline"], "boolean" -> ["false", "true"], else null
function parseEnumValues(typeStr: string): string[] | null {
  const t = typeStr.trim();
  if (t === "boolean") return ["false", "true"];
  const matches = t.match(/"([^"]+)"/g);
  if (matches && matches.length >= 2) return matches.map((m) => m.replace(/"/g, ""));
  return null;
}

// "\"solid\"" -> "solid", "false" -> false, "62" -> 62, anything unparseable -> undefined
function parseDefault(val: string): unknown {
  const t = val.trim();
  if (t === "true") return true;
  if (t === "false") return false;
  const q = t.match(/^"(.*)"$/);
  if (q) return q[1];
  if (t !== "" && !isNaN(Number(t))) return Number(t);
  return undefined;
}

function PropControl({ prop, value, onChange }: { prop: PropDef; value: unknown; onChange: (v: unknown) => void }) {
  const values = parseEnumValues(prop.type);
  const isBool = prop.type.trim() === "boolean";
  const type = prop.type.trim();

  if (isBool) {
    const on = value === true;
    return (
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={prop.name}
        onClick={() => onChange(!on)}
        className={cn("relative h-5 w-9 shrink-0 rounded-full border border-border transition-colors", on ? "bg-brand" : "bg-muted")}
      >
        <span className={cn("absolute top-0.5 h-3.5 w-3.5 rounded-full bg-background shadow transition-all", on ? "left-[1.125rem]" : "left-0.5")} />
      </button>
    );
  }
  if (values) {
    return (
      <div className="flex flex-wrap gap-1">
        {values.map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={value === v}
            onClick={() => onChange(v)}
            className={cn(
              "rounded-md border px-2 py-0.5 font-mono text-[0.6875rem] transition-colors",
              value === v ? "border-brand bg-brand/10 text-brand-text" : "border-border/60 text-muted-foreground hover:border-border hover:text-foreground"
            )}
          >
            {v}
          </button>
        ))}
      </div>
    );
  }
  if (type === "string" || type === "number") {
    return (
      <input
        aria-label={prop.name}
        type={type === "number" ? "number" : "text"}
        value={value === undefined ? "" : String(value)}
        onChange={(e) => onChange(type === "number" ? (e.target.value === "" ? undefined : Number(e.target.value)) : e.target.value)}
        className="w-full rounded-md border border-input bg-background px-2 py-1 text-xs outline-none focus-visible:border-ring"
      />
    );
  }
  // ReactNode, functions, objects: nothing sensible to edit, so show the type.
  return <code className="font-mono text-[0.6875rem] text-muted-foreground">{prop.type}</code>;
}

export function DesignViewer({ slug, meta, code, styleConfig, variant = "default" }: Props) {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [downloaded, setDownloaded] = useState(false);
  const [copiedForAI, setCopiedForAI] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [replay, setReplay] = useState(0);
  // Only props the visitor changed are passed on, so every other prop keeps its real default.
  const [changed, setChanged] = useState<Record<string, unknown>>({});

  const props = meta.props ?? [];

  function flash(set: (v: boolean) => void) {
    set(true);
    setTimeout(() => set(false), 2000);
  }

  function handleDownload() {
    const blob = new Blob([code], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slug}.tsx`;
    a.click();
    URL.revokeObjectURL(url);
    flash(setDownloaded);
  }

  async function handleCopyCode() {
    try {
      await navigator.clipboard.writeText(code);
      flash(setCopiedCode);
    } catch {
      setCopiedCode(false);
    }
  }

  async function handleCopyForAI() {
    try {
      const res = await fetch(`/api/design-code?slug=${slug}&category=${meta.category}&variant=${variant}`);
      const { code: componentSrc, styleCode } = await res.json();
      const bundle = [
        `# ${meta.name} (${slug})`,
        meta.description,
        "",
        AI_CONTRACT,
        "",
        `\`\`\`tsx\n// Component.tsx\n${componentSrc}\`\`\``,
        styleCode ? `\`\`\`ts\n// styles/${variant}.ts\n${styleCode}\`\`\`` : "",
      ]
        .filter(Boolean)
        .join("\n");
      await navigator.clipboard.writeText(bundle);
      flash(setCopiedForAI);
    } catch {
      setCopiedForAI(false);
    }
  }

  const highlighted = useMemo(
    () => fixJSXHighlight(hljs.highlight(code, { language: "typescript" }).value),
    [code]
  );

  const overrides = { ...changed, ...(styleConfig ? { styleConfig } : {}) };
  const dirty = Object.keys(changed).length > 0;

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_17rem]">
      {/* Canvas + Take it bar */}
      <div className="min-w-0 overflow-hidden rounded-xl border border-border shadow-card">
        <div className="relative">
          {/* Corner controls */}
          <div className="absolute right-2 top-2 z-10 flex items-center gap-1">
            <button
              type="button"
              onClick={() => { setReplay((n) => n + 1); setTab("preview"); }}
              title="Replay: remount the component"
              className="flex items-center gap-1 rounded-md border border-border/60 bg-background/80 px-2 py-1 text-[0.6875rem] font-medium text-muted-foreground backdrop-blur transition-colors hover:text-foreground"
            >
              <RotateCcw size={11} /> Replay
            </button>
            <button
              type="button"
              aria-pressed={tab === "code"}
              onClick={() => setTab(tab === "code" ? "preview" : "code")}
              className={cn(
                "flex items-center gap-1 rounded-md border px-2 py-1 text-[0.6875rem] font-medium backdrop-blur transition-colors",
                tab === "code" ? "border-brand bg-brand/10 text-brand-text" : "border-border/60 bg-background/80 text-muted-foreground hover:text-foreground"
              )}
            >
              <Code2 size={11} /> Code
            </button>
          </div>

          {tab === "preview" ? (
            <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden bg-[var(--preview-bg)] px-8 py-14">
              <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: "radial-gradient(circle, var(--preview-dot) 1px, transparent 1px)", backgroundSize: "18px 18px" }} />
              <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 75% 75% at 50% 50%, transparent 30%, var(--preview-vignette) 100%)" }} />
              <div className={cn("relative flex items-center justify-center", meta.previewClass ?? "w-full")}>
                <DesignPreview key={replay} category={meta.category} slug={slug} loadingClass="h-32 w-40" {...overrides} />
              </div>
            </div>
          ) : (
            <div className="relative max-h-[480px] min-h-[320px] overflow-auto bg-background pt-8">
              <pre className="p-5 text-[0.8125rem] leading-relaxed">
                <code className="hljs font-mono" dangerouslySetInnerHTML={{ __html: highlighted }} />
              </pre>
            </div>
          )}
        </div>

        {/* Take it bar */}
        <div className="flex flex-wrap items-center gap-2 border-t border-border bg-muted/30 px-4 py-3">
          <button
            type="button"
            onClick={handleCopyForAI}
            title="Copy component + style source + the styleConfig contract, ready to paste to an AI agent"
            className="flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-btn transition-opacity hover:opacity-90"
          >
            {copiedForAI ? <Check size={13} /> : <Bot size={13} />}
            {copiedForAI ? "Copied" : "Copy for AI"}
          </button>
          <button
            type="button"
            onClick={handleCopyCode}
            className="flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            {copiedCode ? <Check size={13} /> : <Copy size={13} />}
            {copiedCode ? "Copied" : "Copy code"}
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            {downloaded ? <Check size={13} /> : <Download size={13} />}
            {downloaded ? "Downloaded" : `${slug}.tsx`}
          </button>
        </div>
      </div>

      {/* Props column */}
      {props.length > 0 && (
        <aside aria-label="Props" className="min-w-0 rounded-xl border border-border bg-card shadow-card">
          <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Props</h3>
            {dirty && (
              <button type="button" onClick={() => setChanged({})} className="text-[0.6875rem] text-brand-text hover:underline">
                Reset
              </button>
            )}
          </div>
          <ul className="max-h-[560px] divide-y divide-border/50 overflow-y-auto">
            {props.map((p) => {
              const value = p.name in changed ? changed[p.name] : parseDefault(p.default);
              return (
                <li key={p.name} className="space-y-1.5 px-4 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className={cn("font-mono text-[0.8125rem] font-medium", p.name in changed && "text-brand-text")}>{p.name}</span>
                    {p.default !== "—" && p.default !== "undefined" && <code className="font-mono text-[0.625rem] text-brand-3-text">{p.default}</code>}
                  </div>
                  <PropControl prop={p} value={value} onChange={(v) => setChanged((c) => ({ ...c, [p.name]: v }))} />
                  <p className="text-[0.6875rem] leading-snug text-muted-foreground">{p.description}</p>
                </li>
              );
            })}
          </ul>
        </aside>
      )}
    </div>
  );
}

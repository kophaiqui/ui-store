"use client";

import { useState } from "react";
import { UIButton } from "@/designs/inputs/button/Component";
import { UICard } from "@/designs/data-display/card/Component";
import { UIBadge } from "@/designs/data-display/badge/Component";
import { UITabs } from "@/designs/data-display/tabs/Component";
import { UISwitch } from "@/designs/inputs/switch/Component";
import { UIAccordion } from "@/designs/data-display/accordion/Component";
import { UIInput } from "@/designs/inputs/input/Component";

// Cadence is world-agnostic: it uses only semantic tokens and library components,
// so whichever world is chosen in the header re-themes the whole page live.
// Everything below is sample content - nothing is sent anywhere.

const STATS = [
  { value: "12 min", label: "saved per person, per day" },
  { value: "94%", label: "of check-ins finished in under a minute" },
  { value: "3,200", label: "teams on a steady cadence" },
];

const FEATURES = [
  { title: "Async by default", text: "Everyone answers when it suits them. Nobody waits for a meeting to start." },
  { title: "Blockers surface fast", text: "A blocked teammate is highlighted for the whole team, not buried in a thread." },
  { title: "A record that stays", text: "Every check-in is searchable, so last quarter's decisions are one query away." },
];

const STEPS = [
  { label: "Ask", value: "ask", content: "Pick the three questions your team answers. Cadence asks them at the time you choose, in each person's own timezone." },
  { label: "Answer", value: "answer", content: "Teammates reply in under a minute from the app, email, or chat. Short answers are the point." },
  { label: "Read", value: "read", content: "One summary lands each morning. Blockers are on top, wins come next, the rest is a skim." },
];

const PLANS = [
  { name: "Starter", monthly: 0, yearly: 0, text: "For a team of up to 5.", items: ["1 standup", "30 days of history"], cta: "Start free", variant: "outline" as const },
  { name: "Team", monthly: 8, yearly: 6, text: "Per person, for growing teams.", items: ["Unlimited standups", "Unlimited history", "Blocker alerts"], cta: "Start trial", variant: "solid" as const, badge: "Popular" },
  { name: "Company", monthly: 14, yearly: 11, text: "Per person, with controls.", items: ["Everything in Team", "SSO", "Audit log"], cta: "Talk to us", variant: "outline" as const },
];

const FAQ = [
  { value: "q1", title: "Does it replace our meetings?", content: "For status, yes. Keep meetings for the conversations that need a live voice." },
  { value: "q2", title: "Can we pick our own questions?", content: "Yes. Each standup has its own questions, and you can change them whenever you like." },
  { value: "q3", title: "What happens to old check-ins?", content: "They stay searchable for as long as your plan keeps history." },
];

export default function CadencePage() {
  const [yearly, setYearly] = useState(true);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-5xl px-6 pb-20">
      {/* Hero */}
      <section className="grid items-center gap-10 py-16 md:grid-cols-2">
        <div>
          <UIBadge dot>Now with blocker alerts</UIBadge>
          <h1 className="font-display mt-5 text-5xl font-bold leading-[1.05] tracking-tight">
            Standups without the standing around.
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">
            Cadence gathers your team&apos;s updates asynchronously and hands you a calm summary every morning.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <UIButton size="lg">Start free</UIButton>
            <UIButton size="lg" variant="outline">See how it works</UIButton>
          </div>
        </div>

        <UICard padding="lg" shadow>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Tuesday check-in</p>
          <ul className="mt-4 space-y-3 text-sm">
            {[
              ["Ana", "Shipped the billing page. Starting on invoices."],
              ["Ben", "Blocked on the API key for staging."],
              ["Chi", "Reviewing two PRs, then pairing with Ana."],
            ].map(([who, text]) => (
              <li key={who} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand/15 text-xs font-semibold text-brand-text">{who[0]}</span>
                <span>
                  <span className="font-medium">{who}</span>
                  <span className="text-muted-foreground"> - {text}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4"><UIBadge color="amber">1 blocker</UIBadge></div>
        </UICard>
      </section>

      {/* Stats */}
      <section className="grid gap-4 sm:grid-cols-3">
        {STATS.map((s) => (
          <UICard key={s.label} padding="md">
            <p className="font-display text-3xl font-bold tracking-tight">{s.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
          </UICard>
        ))}
      </section>

      {/* Features */}
      <section className="py-20">
        <h2 className="font-display text-3xl font-bold tracking-tight">Built for teams that value their afternoons</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {FEATURES.map((f) => (
            <UICard key={f.title} padding="lg" hoverable>
              <h3 className="font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
            </UICard>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="pb-20">
        <h2 className="font-display mb-6 text-3xl font-bold tracking-tight">How it works</h2>
        <UITabs tabs={STEPS.map((s) => ({ ...s, content: <p className="text-muted-foreground">{s.content}</p> }))} defaultValue="ask" />
      </section>

      {/* Pricing */}
      <section className="pb-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-bold tracking-tight">Pricing</h2>
          <UISwitch label="Yearly billing" checked={yearly} onCheckedChange={setYearly} />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {PLANS.map((p) => (
            <UICard key={p.name} padding="lg" shadow={!!p.badge}>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{p.name}</h3>
                {p.badge && <UIBadge color="violet">{p.badge}</UIBadge>}
              </div>
              <p className="font-display mt-4 text-4xl font-bold">
                ${yearly ? p.yearly : p.monthly}
                <span className="text-sm font-normal text-muted-foreground"> /mo</span>
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{p.text}</p>
              <ul className="my-5 space-y-2 text-sm">
                {p.items.map((i) => <li key={i}>- {i}</li>)}
              </ul>
              <UIButton variant={p.variant} fullWidth>{p.cta}</UIButton>
            </UICard>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-20">
        <h2 className="font-display mb-6 text-3xl font-bold tracking-tight">Questions</h2>
        <UIAccordion items={FAQ} defaultOpen="q1" bordered />
      </section>

      {/* Signup */}
      <section>
        <UICard padding="lg">
          <h2 className="font-display text-2xl font-bold tracking-tight">Try Cadence this week</h2>
          <p className="mt-2 text-sm text-muted-foreground">This is a demo, so nothing is saved or sent.</p>
          <form
            className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div className="flex-1">
              <UIInput type="email" label="Work email" placeholder="you@company.com" value={email} onChange={(e) => { setEmail(e.target.value); setSent(false); }} required />
            </div>
            <UIButton type="submit">Get started</UIButton>
          </form>
          {sent && <p role="status" className="mt-3 text-sm text-brand-text">Sample only - no account was created.</p>}
        </UICard>
      </section>

      <footer className="mt-16 border-t border-border/60 pt-6 text-xs text-muted-foreground">
        Cadence is a fictional product made to show That One UI. Change the world in the header to see it re-themed.
      </footer>
    </div>
  );
}

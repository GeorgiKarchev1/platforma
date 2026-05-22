import { Check, X, Minus } from "lucide-react";

const ROWS = [
  { label: "Understands your business", generic: "no", clip: "no", karchx: "yes" },
  { label: "Tells you what to post", generic: "no", clip: "no", karchx: "yes" },
  { label: "Weekly plan, not one-off posts", generic: "no", clip: "no", karchx: "yes" },
  { label: "Repurposes natively per platform", generic: "partial", clip: "no", karchx: "yes" },
  { label: "Built for non-creators", generic: "no", clip: "no", karchx: "yes" },
  { label: "Works without a content team", generic: "no", clip: "no", karchx: "yes" },
] as const;

export function Different() {
  return (
    <section id="different" className="py-28 md:py-36 border-t border-border">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-subtle-foreground">
            Why KarchX is different
          </p>
          <h2 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight max-w-3xl mx-auto leading-tight">
            Built for businesses. Not for blank prompts.
          </h2>
        </div>

        <div className="mt-14 overflow-hidden rounded-2xl border border-border-bright bg-surface/40">
          <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr] text-xs font-mono uppercase tracking-wider text-subtle-foreground border-b border-border">
            <div className="p-4" />
            <div className="p-4 text-center">Generic AI</div>
            <div className="p-4 text-center">Clipping tools</div>
            <div className="p-4 text-center bg-accent/10 text-accent border-l border-accent/30">
              KarchX
            </div>
          </div>
          {ROWS.map((row, i) => (
            <div
              key={row.label}
              className={`grid grid-cols-[1.5fr_1fr_1fr_1fr] text-sm ${
                i !== ROWS.length - 1 ? "border-b border-border" : ""
              }`}
            >
              <div className="p-4 text-foreground">{row.label}</div>
              <Cell value={row.generic} />
              <Cell value={row.clip} />
              <Cell value={row.karchx} highlight />
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-lg text-muted-foreground">
          KarchX is not a writing assistant. It&apos;s the{" "}
          <span className="text-foreground font-medium">system around the writing.</span>
        </p>
      </div>
    </section>
  );
}

function Cell({ value, highlight }: { value: "yes" | "no" | "partial"; highlight?: boolean }) {
  const cls = highlight ? "bg-accent/10 border-l border-accent/30" : "";
  if (value === "yes") {
    return (
      <div className={`p-4 grid place-items-center ${cls}`}>
        <Check className={`size-5 ${highlight ? "text-accent" : "text-success"}`} />
      </div>
    );
  }
  if (value === "partial") {
    return (
      <div className={`p-4 grid place-items-center ${cls}`}>
        <Minus className="size-5 text-warning" />
      </div>
    );
  }
  return (
    <div className={`p-4 grid place-items-center ${cls}`}>
      <X className="size-5 text-subtle-foreground" />
    </div>
  );
}

import { FileText, Mail } from "lucide-react";

const PLATFORMS = [
  { glyph: "in", label: "LinkedIn", note: "Long-form post · hook · CTA" },
  { glyph: "𝕏", label: "X / Twitter", note: "Tight 6-tweet thread" },
  { glyph: "IG", label: "Instagram", note: "Carousel script + caption" },
  { glyph: "▶", label: "YouTube Short", note: "30s script · on-screen text" },
  { glyph: "@", label: "Newsletter", note: "Plain-text, ready to send", icon: Mail },
];

export function Repurposing() {
  return (
    <section className="py-28 md:py-36 border-t border-border relative overflow-hidden">
      <div className="absolute inset-0 glow-accent pointer-events-none opacity-50" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-subtle-foreground">
            Repurposing engine
          </p>
          <h2 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight max-w-3xl mx-auto leading-tight">
            One idea in. A week of content out.
          </h2>
          <p className="mt-5 max-w-2xl mx-auto text-[15px] text-muted-foreground leading-relaxed">
            Each platform gets its own version — not a copy-paste. KarchX rewrites
            tone, length, and structure for how people actually consume content on
            each one.
          </p>
        </div>

        <div className="mt-16 grid lg:grid-cols-[1fr_auto_2fr] gap-10 items-center">
          {/* Input card */}
          <div className="rounded-2xl border border-border-bright bg-surface/80 backdrop-blur p-6">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-subtle-foreground">
              <FileText className="size-3.5 text-accent" />
              Your idea
            </div>
            <p className="mt-3 text-sm text-foreground leading-relaxed">
              How we got our first 10 clients without a single sales call —
              the 3 things we did differently from day one.
            </p>
            <div className="mt-4 pt-4 border-t border-border flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-subtle-foreground">
              <span className="size-1.5 rounded-full bg-accent" /> business-aware · brand-voice
            </div>
          </div>

          {/* Arrow / divider */}
          <div className="hidden lg:flex flex-col items-center text-subtle-foreground">
            <div className="w-px h-12 bg-gradient-to-b from-transparent to-accent/60" />
            <div className="text-xs font-mono uppercase tracking-wider my-3">repurpose</div>
            <div className="w-px h-12 bg-gradient-to-t from-transparent to-accent/60" />
          </div>

          {/* Platform outputs */}
          <div className="grid sm:grid-cols-2 gap-3">
            {PLATFORMS.map(({ glyph, label, note }) => (
              <div
                key={label}
                className="rounded-xl border border-border bg-surface/60 p-4 transition-colors hover:border-accent/40"
              >
                <div className="flex items-center gap-2">
                  <span className="size-6 grid place-items-center rounded-md bg-accent/15 text-accent border border-accent/30 text-[11px] font-mono font-semibold">
                    {glyph}
                  </span>
                  <span className="text-sm font-semibold">{label}</span>
                </div>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                  {note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

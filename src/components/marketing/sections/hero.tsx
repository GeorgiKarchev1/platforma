import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative pt-36 md:pt-40 pb-24 overflow-hidden">
      {/* glow */}
      <div className="absolute inset-0 glow-accent pointer-events-none" aria-hidden />
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-6 text-center">
        <div className="eyebrow mx-auto">
          <span className="dot" />
          AI Content Operating System · For Small Businesses
        </div>

        <h1 className="mt-8 text-5xl sm:text-6xl md:text-7xl font-semibold tracking-[-0.025em] leading-[1.05]">
          Know what to post.
          <br />
          Create it faster.
          <br />
          <span className="bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent">
            Stay consistent.
          </span>
        </h1>

        <p className="mt-7 mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed">
          KarchX Content OS turns your business knowledge into a weekly stream of
          ready-to-post content — across every platform, without a content team.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/sign-up">
            <Button size="lg" className="group">
              Start Building My Content System
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <Link href="#how">
            <Button size="lg" variant="ghost">
              See how it works
            </Button>
          </Link>
        </div>

        <p className="mt-6 text-xs text-subtle-foreground">
          Free workspace · No credit card · Setup in under 5 minutes
        </p>

        {/* Product mock */}
        <HeroProductMock />
      </div>
    </section>
  );
}

function HeroProductMock() {
  return (
    <div className="relative mt-16 mx-auto max-w-5xl">
      <div className="absolute -inset-20 bg-accent/10 blur-3xl rounded-full pointer-events-none" aria-hidden />
      <div className="relative rounded-2xl border border-border-bright bg-surface/80 backdrop-blur-xl overflow-hidden shadow-[0_24px_80px_-12px_rgb(0_0_0_/_0.6)]">
        {/* window bar */}
        <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border bg-surface-muted/60">
          <span className="size-2.5 rounded-full bg-zinc-700" />
          <span className="size-2.5 rounded-full bg-zinc-700" />
          <span className="size-2.5 rounded-full bg-zinc-700" />
          <span className="ml-4 text-xs font-mono text-subtle-foreground">
            karchx.app / workspace / week-of-may-22
          </span>
        </div>
        <div className="grid grid-cols-12 gap-0">
          {/* sidebar */}
          <div className="col-span-3 border-r border-border p-4 space-y-1 hidden md:block">
            {["Dashboard", "Pillars", "Ideas", "Hooks", "Plan", "Sources", "Settings"].map((l, i) => (
              <div
                key={l}
                className={`px-3 py-2 rounded-lg text-sm flex items-center gap-2 ${
                  i === 4 ? "bg-accent/15 text-foreground border border-accent/30" : "text-muted-foreground"
                }`}
              >
                <span className={`size-1.5 rounded-full ${i === 4 ? "bg-accent" : "bg-border-bright"}`} />
                {l}
              </div>
            ))}
          </div>
          {/* main */}
          <div className="col-span-12 md:col-span-9 p-6 text-left">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-subtle-foreground mb-2">
              <Sparkles className="size-3.5 text-accent" />
              This week's plan
            </div>
            <h3 className="text-2xl font-semibold tracking-tight">
              5 ideas, 14 posts, in your voice.
            </h3>
            <div className="mt-5 grid sm:grid-cols-2 gap-3">
              {MOCK_IDEAS.map((idea) => (
                <div
                  key={idea.title}
                  className="rounded-xl border border-border bg-surface-muted/60 p-4"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/30">
                      {idea.pillar}
                    </span>
                    <span className="text-[10px] font-mono text-subtle-foreground">
                      {idea.day}
                    </span>
                  </div>
                  <p className="text-sm font-medium leading-snug">{idea.title}</p>
                  <div className="mt-3 flex items-center gap-1.5">
                    {idea.platforms.map((p) => (
                      <span
                        key={p}
                        className="text-[10px] px-1.5 py-0.5 rounded-md border border-border text-muted-foreground"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const MOCK_IDEAS = [
  {
    pillar: "Authority",
    day: "MON 10:00",
    title: "The 3 questions every B2B founder fails to answer on their About page",
    platforms: ["LinkedIn", "X", "Newsletter"],
  },
  {
    pillar: "Education",
    day: "TUE 11:30",
    title: "Why your offer sounds like everyone else's — and the 90-second fix",
    platforms: ["LinkedIn", "IG"],
  },
  {
    pillar: "Story",
    day: "WED 09:15",
    title: "How we got our first 10 clients without a single sales call",
    platforms: ["LinkedIn", "X", "YT Short"],
  },
  {
    pillar: "Contrarian",
    day: "FRI 13:00",
    title: "Stop publishing 'thought leadership'. Publish proof.",
    platforms: ["LinkedIn", "X"],
  },
];

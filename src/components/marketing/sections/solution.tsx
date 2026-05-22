import Link from "next/link";
import { ArrowRight, Compass, Zap, Repeat } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Solution() {
  return (
    <section id="solution" className="relative py-28 md:py-36 overflow-hidden">
      <div className="absolute inset-0 glow-accent pointer-events-none opacity-60" aria-hidden />
      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <p className="text-xs font-mono uppercase tracking-[0.18em] text-subtle-foreground">
          Introducing
        </p>
        <h2 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight">
          Your operating system for
          <br />
          showing up every week.
        </h2>
        <p className="mt-6 max-w-2xl mx-auto text-[15px] text-muted-foreground leading-relaxed">
          One workspace that knows your business, plans your week, writes in your voice,
          and turns every idea into platform-ready content. No team required.
        </p>

        <div className="mt-14 grid md:grid-cols-3 gap-4">
          <OutcomeCard
            icon={<Compass className="size-5" />}
            label="Clarity"
            title="Know what to post"
            body="Pulled from your business — pillars, audience, goals — not a generic prompt."
          />
          <OutcomeCard
            icon={<Zap className="size-5" />}
            label="Speed"
            title="Minutes, not hours"
            body="Hooks, captions, scripts — drafted in your voice, ready to publish."
          />
          <OutcomeCard
            icon={<Repeat className="size-5" />}
            label="Consistency"
            title="Every week, no team"
            body="Show up week after week without burning out or hiring."
          />
        </div>

        <div className="mt-12">
          <Link href="/sign-up">
            <Button size="lg" className="group">
              Start My Content System
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

function OutcomeCard({
  icon,
  label,
  title,
  body,
}: {
  icon: React.ReactNode;
  label: string;
  title: string;
  body: string;
}) {
  return (
    <div className="relative rounded-2xl border border-border-bright bg-surface/60 backdrop-blur-sm p-6 text-left">
      <div className="flex items-center gap-2">
        <div className="size-10 grid place-items-center rounded-xl bg-accent/15 text-accent border border-accent/30">
          {icon}
        </div>
        <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-accent">
          {label}
        </span>
      </div>
      <h3 className="mt-5 text-xl font-semibold tracking-tight">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{body}</p>
    </div>
  );
}

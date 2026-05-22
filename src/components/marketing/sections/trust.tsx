import { Star } from "lucide-react";

export function Trust() {
  return (
    <section className="border-y border-border bg-surface/40">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <p className="text-center text-xs font-mono uppercase tracking-[0.18em] text-subtle-foreground">
          Built for founders, service businesses, and lean teams
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-4 fill-accent text-accent" />
            ))}
          </div>
          <p className="text-sm text-muted-foreground italic">
            &ldquo;The first AI tool that actually understands my business.&rdquo;
          </p>
          <span className="text-xs text-subtle-foreground">— Beta user</span>
        </div>
      </div>
    </section>
  );
}

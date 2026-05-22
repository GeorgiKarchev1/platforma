import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="relative py-32 md:py-40 overflow-hidden">
      <div className="absolute inset-0 glow-accent pointer-events-none" aria-hidden />
      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <div className="eyebrow mx-auto">
          <span className="dot" />
          Free workspace · No credit card
        </div>
        <h2 className="mt-8 text-5xl md:text-6xl font-semibold tracking-tight leading-[1.05]">
          Your content system is one
          <br />
          <span className="bg-gradient-to-r from-foreground to-accent bg-clip-text text-transparent">
            workspace away.
          </span>
        </h2>
        <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
          Know what to post. Create it faster. Stay consistent —
          <br className="hidden sm:inline" />
          without a content team.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/sign-up">
            <Button size="xl" className="group">
              Start Building My Content System
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
        <p className="mt-5 text-xs text-subtle-foreground">
          Setup in under 5 minutes
        </p>
      </div>
    </section>
  );
}

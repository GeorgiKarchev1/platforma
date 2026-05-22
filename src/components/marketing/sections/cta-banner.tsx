import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaBanner() {
  return (
    <section className="py-20 border-t border-border">
      <div className="mx-auto max-w-5xl px-6">
        <div className="relative overflow-hidden rounded-3xl border border-border-bright bg-surface/60 p-10 md:p-16 text-center">
          <div className="absolute inset-0 glow-accent pointer-events-none" aria-hidden />
          <div className="relative">
            <h3 className="text-3xl md:text-4xl font-semibold tracking-tight">
              Stop writing your content calendar from scratch.
            </h3>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto leading-relaxed">
              Let KarchX build the plan, draft the posts, and rewrite for every
              platform — in your voice.
            </p>
            <div className="mt-8">
              <Link href="/sign-up">
                <Button size="lg" className="group">
                  Start My Free Workspace
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

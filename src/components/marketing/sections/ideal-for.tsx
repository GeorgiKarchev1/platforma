import { Briefcase, HandHelping, Building, Layers } from "lucide-react";

const AUDIENCES = [
  {
    icon: Briefcase,
    title: "Founders",
    body: "You know your space cold. KarchX turns that knowledge into a weekly stream of posts that build authority and inbound leads.",
  },
  {
    icon: HandHelping,
    title: "Service Businesses",
    body: "Coaches, consultants, agencies, studios. Stay top-of-mind with clients and prospects without spending Sundays writing captions.",
  },
  {
    icon: Building,
    title: "Small B2B Teams",
    body: "One marketer wearing five hats? KarchX gives you a system that does the planning, drafting, and repurposing for you.",
  },
  {
    icon: Layers,
    title: "Lean Agencies",
    body: "Run content for multiple clients without scaling headcount. KarchX gives each client their own context, voice, and plan.",
  },
];

export function IdealFor() {
  return (
    <section className="py-28 md:py-36 border-t border-border">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-subtle-foreground">
            Ideal for
          </p>
          <h2 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight max-w-3xl mx-auto leading-tight">
            Built for the businesses that don&apos;t have a content team — and
            shouldn&apos;t need one.
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {AUDIENCES.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="rounded-2xl border border-border bg-surface/40 p-6 transition-colors hover:border-border-bright"
            >
              <div className="size-10 grid place-items-center rounded-xl bg-accent/15 text-accent border border-accent/30">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

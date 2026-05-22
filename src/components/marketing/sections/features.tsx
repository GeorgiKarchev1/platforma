import {
  Building2,
  Columns3,
  CalendarRange,
  Sparkles,
  Layers,
  Mic,
  Clock4,
  Captions,
  Download,
  FileText,
} from "lucide-react";

const FEATURES = [
  {
    icon: Building2,
    title: "Business Onboarding",
    body: "KarchX learns your offer, audience, and positioning so every output sounds like your business — not generic AI.",
  },
  {
    icon: Columns3,
    title: "Content Pillars",
    body: "Get 3–5 strategic content pillars built around your business, so every post ladders up to a goal.",
  },
  {
    icon: CalendarRange,
    title: "Weekly Content Plan",
    body: "Open Monday, see your week. A fresh plan of posts, hooks, and angles — refreshed every week.",
  },
  {
    icon: Sparkles,
    title: "Hook Generator",
    body: "Scroll-stopping hooks built for your audience and platform. Stop opening with 'Here's something interesting.'",
  },
  {
    icon: Layers,
    title: "Repurposing Engine",
    body: "Turn one piece of content into LinkedIn, X, Instagram, YouTube — rewritten natively for each platform.",
  },
  {
    icon: Mic,
    title: "Brand Voice Settings",
    body: "Set your tone once. Every generated post sounds like you wrote it — not a chatbot.",
  },
];

const MINI = [
  { icon: Clock4, label: "Best time to post" },
  { icon: FileText, label: "Transcript & video input" },
  { icon: Captions, label: "Auto subtitles" },
  { icon: Download, label: "One-click export" },
];

export function Features() {
  return (
    <section id="features" className="py-28 md:py-36 border-t border-border">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-subtle-foreground">
            Core features
          </p>
          <h2 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight max-w-3xl mx-auto leading-tight">
            Everything you need to run content like a team — without one.
          </h2>
        </div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="group relative rounded-2xl border border-border bg-surface/40 p-6 transition-all hover:border-accent/40 hover:-translate-y-0.5"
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

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {MINI.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 rounded-full border border-border bg-surface/40 px-3.5 py-1.5 text-xs text-muted-foreground"
            >
              <Icon className="size-3.5 text-accent" />
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

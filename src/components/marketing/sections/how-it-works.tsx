const STEPS = [
  {
    n: "01",
    title: "Tell KarchX about your business",
    body: "A short onboarding captures your offer, audience, voice, and goals. This is the context everything else runs on.",
  },
  {
    n: "02",
    title: "Get your pillars and weekly plan",
    body: "KarchX generates your content pillars and a fresh weekly plan — what to post, when, and why.",
  },
  {
    n: "03",
    title: "Generate posts in your voice",
    body: "Hooks, captions, long-form, short-form scripts. Written around your business, ready to publish.",
  },
  {
    n: "04",
    title: "Repurpose across every platform",
    body: "One idea becomes a LinkedIn post, a tweet thread, a carousel, a YouTube hook — rewritten natively for each.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="py-28 md:py-36 border-t border-border">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-subtle-foreground">
            How it works
          </p>
          <h2 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight max-w-3xl mx-auto leading-tight">
            From business context to ready-to-post content — in four steps.
          </h2>
        </div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {STEPS.map((s, i) => (
            <div
              key={s.n}
              className="relative rounded-2xl border border-border bg-surface/40 p-6 transition-colors hover:border-border-bright"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl font-mono text-accent">{s.n}</span>
                {i < STEPS.length - 1 && (
                  <div className="hidden lg:block size-2 rounded-full bg-border" aria-hidden />
                )}
              </div>
              <h3 className="mt-6 text-lg font-semibold leading-snug">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {s.body}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center text-sm text-subtle-foreground">
          No prompts. No blank pages. No content calendar from scratch.
        </p>
      </div>
    </section>
  );
}

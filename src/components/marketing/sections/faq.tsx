"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const ITEMS = [
  {
    q: "Is this another AI writer?",
    a: "No. AI writers give you words when you prompt them. KarchX runs the full content workflow — strategy, planning, writing, and repurposing — around your business context.",
  },
  {
    q: "Is KarchX a video editor or clipping tool?",
    a: "No. You can drop in a transcript or video as input, but KarchX is built for the content system around your business — not for editing or clipping videos.",
  },
  {
    q: "Do I need to be a creator to use this?",
    a: "No. KarchX is built specifically for founders, small businesses, and service teams who don't have a content team and don't want to become 'creators.' You stay focused on your business; KarchX handles the content.",
  },
  {
    q: "How is this different from ChatGPT?",
    a: "ChatGPT writes when you ask. KarchX knows what to ask. It holds your business context, builds your weekly plan, runs your repurposing, and keeps your brand voice consistent across every output.",
  },
  {
    q: "Will the content sound like me?",
    a: "Yes. The brand voice setting and onboarding capture how you write and talk. The more you use it, the closer it gets.",
  },
  {
    q: "Which platforms does it support?",
    a: "LinkedIn, X (Twitter), Instagram, Facebook, YouTube (long + shorts), TikTok captions, and email/newsletter formats.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes — start with a free workspace. Upgrade only when you're ready to run your full weekly plan.",
  },
  {
    q: "Who is this NOT for?",
    a: "If you want a video clipper, a viral hack tool, or an enterprise marketing suite — KarchX isn't for you. It's built for small businesses that want a content system, not a toolbox.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-28 md:py-36 border-t border-border">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-subtle-foreground">
            FAQ
          </p>
          <h2 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight">
            Questions, answered.
          </h2>
        </div>

        <div className="mt-12 divide-y divide-border border border-border rounded-2xl bg-surface/40 overflow-hidden">
          {ITEMS.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={it.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-surface-hover/60 cursor-pointer"
                >
                  <span className="font-medium">{it.q}</span>
                  <ChevronDown
                    className={cn(
                      "size-4 text-muted-foreground transition-transform",
                      isOpen && "rotate-180 text-accent"
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 -mt-1 text-sm text-muted-foreground leading-relaxed">
                      {it.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Sparkles, Loader2, RefreshCw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  generatePillarsAction,
  deletePillarAction,
} from "@/server/actions/pillars";

type Pillar = {
  id: string;
  title: string;
  description: string;
  exampleTopics: string[];
};

export function PillarsClient({ initial }: { initial: Pillar[] }) {
  const [pillars, setPillars] = useState(initial);
  const [pending, startTransition] = useTransition();
  const empty = pillars.length === 0;

  const onGenerate = () => {
    startTransition(async () => {
      const res = await generatePillarsAction();
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      toast.success(`Generated ${res.data?.created} pillars`);
      // Optimistic: real refresh comes from revalidatePath on next nav.
      // For now reload to reflect server state.
      window.location.reload();
    });
  };

  const onDelete = (id: string) => {
    startTransition(async () => {
      const res = await deletePillarAction(id);
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      setPillars((p) => p.filter((x) => x.id !== id));
      toast.success("Pillar removed");
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface/40 px-5 py-4">
        <div className="text-sm">
          <div className="font-medium">
            {empty ? "No pillars yet" : `${pillars.length} active pillar${pillars.length === 1 ? "" : "s"}`}
          </div>
          <div className="text-xs text-muted-foreground">
            {empty
              ? "Generate your first set — takes about 10 seconds."
              : "Re-generate any time. Adds new pillars; existing ones stay."}
          </div>
        </div>
        <Button onClick={onGenerate} disabled={pending}>
          {pending ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Generating
            </>
          ) : empty ? (
            <>
              <Sparkles className="size-4" />
              Generate pillars
            </>
          ) : (
            <>
              <RefreshCw className="size-4" />
              Generate more
            </>
          )}
        </Button>
      </div>

      {empty ? (
        <EmptyState />
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {pillars.map((p) => (
            <Card key={p.id}>
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <CardTitle>{p.title}</CardTitle>
                    <CardDescription>{p.description}</CardDescription>
                  </div>
                  <button
                    onClick={() => onDelete(p.id)}
                    disabled={pending}
                    aria-label="Remove pillar"
                    className="text-subtle-foreground hover:text-danger transition-colors p-1 -m-1 rounded cursor-pointer disabled:opacity-50"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-[11px] font-mono uppercase tracking-wider text-subtle-foreground mb-2">
                  Example topics
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {p.exampleTopics.map((t, i) => (
                    <Badge key={i} variant="default">
                      {t}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="rounded-2xl border border-dashed border-border-bright bg-surface/30 p-10 text-center">
      <div className="size-12 grid place-items-center rounded-2xl bg-accent/15 text-accent border border-accent/30 mx-auto">
        <Sparkles className="size-6" />
      </div>
      <h3 className="mt-5 font-semibold text-lg">Generate your first pillars</h3>
      <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
        KarchX will read your business context and propose 3–5 strategic content
        pillars. Each comes with example topics you can publish from right away.
      </p>
    </div>
  );
}

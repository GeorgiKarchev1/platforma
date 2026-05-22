import { Sparkles } from "lucide-react";
import { db } from "@/lib/db";
import { requireOnboardedWorkspace } from "@/lib/workspace";
import { PillarsClient } from "@/components/app/pillars-client";

export const metadata = { title: "Content pillars" };

export default async function PillarsPage() {
  const { workspace } = await requireOnboardedWorkspace();

  const pillars = await db.contentPillar.findMany({
    where: { workspaceId: workspace.id, archived: false },
    orderBy: { position: "asc" },
  });

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-subtle-foreground">
            <Sparkles className="size-3.5 text-accent" />
            Strategy
          </div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Content pillars
          </h1>
          <p className="mt-2 text-muted-foreground max-w-xl">
            3–5 strategic categories that every post ladders up to. KarchX uses these
            to keep your content focused and consistent.
          </p>
        </div>
      </div>

      <PillarsClient
        initial={pillars.map((p) => ({
          id: p.id,
          title: p.title,
          description: p.description,
          exampleTopics: p.exampleTopics,
        }))}
      />
    </div>
  );
}

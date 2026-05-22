"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireOnboardedWorkspace } from "@/lib/workspace";
import { generatePillars } from "@/ai/generators/generate-pillars";
import type { ActionResult } from "@/server/actions/onboarding";

export async function generatePillarsAction(): Promise<
  ActionResult<{ created: number }>
> {
  const { workspace } = await requireOnboardedWorkspace();

  try {
    const result = await generatePillars(workspace.id);

    const existingCount = await db.contentPillar.count({
      where: { workspaceId: workspace.id, archived: false },
    });

    await db.$transaction(
      result.pillars.map((p, i) =>
        db.contentPillar.create({
          data: {
            workspaceId: workspace.id,
            title: p.title,
            description: p.description,
            exampleTopics: p.exampleTopics,
            position: existingCount + i,
          },
        })
      )
    );

    revalidatePath("/pillars");
    revalidatePath("/dashboard");
    return { ok: true, data: { created: result.pillars.length } };
  } catch (err) {
    console.error("[pillars] generate failed:", err);
    return {
      ok: false,
      error:
        err instanceof Error
          ? err.message
          : "Pillar generation failed. Try again.",
    };
  }
}

const updatePillarSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(2).max(60).optional(),
  description: z.string().min(20).max(280).optional(),
  archived: z.boolean().optional(),
});

export async function updatePillarAction(
  input: z.infer<typeof updatePillarSchema>
): Promise<ActionResult> {
  const parsed = updatePillarSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Invalid input" };

  const { workspace } = await requireOnboardedWorkspace();
  const pillar = await db.contentPillar.findFirst({
    where: { id: parsed.data.id, workspaceId: workspace.id },
  });
  if (!pillar) return { ok: false, error: "Pillar not found" };

  const { id, ...patch } = parsed.data;
  await db.contentPillar.update({ where: { id }, data: patch });
  revalidatePath("/pillars");
  return { ok: true };
}

export async function deletePillarAction(id: string): Promise<ActionResult> {
  const { workspace } = await requireOnboardedWorkspace();
  const pillar = await db.contentPillar.findFirst({
    where: { id, workspaceId: workspace.id },
  });
  if (!pillar) return { ok: false, error: "Pillar not found" };
  await db.contentPillar.delete({ where: { id } });
  revalidatePath("/pillars");
  return { ok: true };
}

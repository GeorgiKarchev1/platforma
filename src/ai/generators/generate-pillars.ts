import { generateObject } from "ai";
import { getModel, modelId } from "@/ai/client";
import { buildBusinessContext } from "@/ai/context";
import { PillarsOutputSchema, type PillarsOutput } from "@/ai/schemas/pillars";
import { pillarsSystemPrompt, pillarsUserPrompt } from "@/ai/prompts/pillars";
import { db } from "@/lib/db";

export async function generatePillars(workspaceId: string): Promise<PillarsOutput> {
  const ctx = await buildBusinessContext(workspaceId);

  const result = await generateObject({
    model: getModel("smart"),
    schema: PillarsOutputSchema,
    system: pillarsSystemPrompt(),
    prompt: pillarsUserPrompt(ctx),
    temperature: 0.7,
  });

  await db.usageEvent.create({
    data: {
      workspaceId,
      type: "ai.generate.pillars",
      tokensIn: result.usage?.inputTokens ?? null,
      tokensOut: result.usage?.outputTokens ?? null,
      meta: { model: modelId("smart") },
    },
  });

  return result.object;
}

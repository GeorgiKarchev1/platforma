"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireWorkspace } from "@/lib/workspace";

export const onboardingSchema = z.object({
  businessName: z.string().min(2, "Tell us your business name").max(80),
  industry: z.string().max(60).optional().nullable(),
  offer: z.string().min(10, "Describe what you sell — at least a sentence").max(600),
  audience: z.string().min(10, "Describe who you sell to").max(600),
  positioning: z.string().max(600).optional().nullable(),
  uniqueValue: z.string().max(600).optional().nullable(),
  goals: z.array(z.string()).min(1, "Pick at least one goal").max(5),
  competitors: z.string().max(600).optional().nullable(),

  tone: z.array(z.string()).max(5).default([]),
  style: z.string().max(400).optional().nullable(),
  doList: z.array(z.string()).max(8).default([]),
  dontList: z.array(z.string()).max(8).default([]),
  samples: z.array(z.string().max(800)).max(3).default([]),
});

export type OnboardingInput = z.infer<typeof onboardingSchema>;

export type ActionResult<T = unknown> =
  | { ok: true; data?: T }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> };

export async function saveOnboarding(input: OnboardingInput): Promise<ActionResult> {
  const parsed = onboardingSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Some fields need attention.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const { workspace } = await requireWorkspace();
  const d = parsed.data;

  await db.$transaction([
    db.businessProfile.upsert({
      where: { workspaceId: workspace.id },
      update: {
        businessName: d.businessName,
        industry: d.industry || null,
        offer: d.offer,
        audience: d.audience,
        positioning: d.positioning || null,
        uniqueValue: d.uniqueValue || null,
        goals: d.goals,
        competitors: d.competitors || null,
        onboarded: true,
      },
      create: {
        workspaceId: workspace.id,
        businessName: d.businessName,
        industry: d.industry || null,
        offer: d.offer,
        audience: d.audience,
        positioning: d.positioning || null,
        uniqueValue: d.uniqueValue || null,
        goals: d.goals,
        competitors: d.competitors || null,
        onboarded: true,
      },
    }),
    db.brandVoice.upsert({
      where: { workspaceId: workspace.id },
      update: {
        tone: d.tone,
        style: d.style || null,
        doList: d.doList,
        dontList: d.dontList,
        samples: d.samples,
      },
      create: {
        workspaceId: workspace.id,
        tone: d.tone,
        style: d.style || null,
        doList: d.doList,
        dontList: d.dontList,
        samples: d.samples,
      },
    }),
  ]);

  revalidatePath("/dashboard");
  redirect("/dashboard");
}

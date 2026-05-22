import { db } from "@/lib/db";

export type BusinessContext = {
  workspaceId: string;
  business: {
    name: string;
    industry: string | null;
    offer: string;
    audience: string;
    positioning: string | null;
    uniqueValue: string | null;
    goals: string[];
    competitors: string | null;
  };
  voice: {
    tone: string[];
    style: string | null;
    doList: string[];
    dontList: string[];
    samples: string[];
  };
  pillars: { id: string; title: string; description: string }[];
  recentAssets: { title: string | null; body: string }[];
};

/**
 * Builds the single source of truth that every generator consumes.
 * Computed once per request; reused for any number of downstream AI calls.
 */
export async function buildBusinessContext(
  workspaceId: string
): Promise<BusinessContext> {
  const [business, voice, pillars, recent] = await Promise.all([
    db.businessProfile.findUnique({ where: { workspaceId } }),
    db.brandVoice.findUnique({ where: { workspaceId } }),
    db.contentPillar.findMany({
      where: { workspaceId, archived: false },
      orderBy: { position: "asc" },
    }),
    db.contentAsset.findMany({
      where: { workspaceId },
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { title: true, body: true },
    }),
  ]);

  if (!business) {
    throw new Error(
      "Business profile not found. The workspace must complete onboarding first."
    );
  }

  return {
    workspaceId,
    business: {
      name: business.businessName,
      industry: business.industry,
      offer: business.offer,
      audience: business.audience,
      positioning: business.positioning,
      uniqueValue: business.uniqueValue,
      goals: business.goals,
      competitors: business.competitors,
    },
    voice: {
      tone: voice?.tone ?? [],
      style: voice?.style ?? null,
      doList: voice?.doList ?? [],
      dontList: voice?.dontList ?? [],
      samples: voice?.samples ?? [],
    },
    pillars: pillars.map((p) => ({
      id: p.id,
      title: p.title,
      description: p.description,
    })),
    recentAssets: recent,
  };
}

/**
 * Render the business context as a compact markdown block that prompts can embed.
 * Keep this stable — prompts depend on the structure.
 */
export function renderBusinessContext(ctx: BusinessContext): string {
  const lines: string[] = [];
  const b = ctx.business;

  lines.push(`<business>`);
  lines.push(`Name: ${b.name}`);
  if (b.industry) lines.push(`Industry: ${b.industry}`);
  lines.push(`Offer: ${b.offer}`);
  lines.push(`Audience: ${b.audience}`);
  if (b.positioning) lines.push(`Positioning: ${b.positioning}`);
  if (b.uniqueValue) lines.push(`Unique value: ${b.uniqueValue}`);
  if (b.goals.length) lines.push(`Goals: ${b.goals.join(", ")}`);
  if (b.competitors) lines.push(`Competitors: ${b.competitors}`);
  lines.push(`</business>`);

  const v = ctx.voice;
  if (v.tone.length || v.style || v.doList.length || v.dontList.length) {
    lines.push(``);
    lines.push(`<brand_voice>`);
    if (v.tone.length) lines.push(`Tone: ${v.tone.join(", ")}`);
    if (v.style) lines.push(`Style: ${v.style}`);
    if (v.doList.length) lines.push(`Do: ${v.doList.join(" | ")}`);
    if (v.dontList.length) lines.push(`Don't: ${v.dontList.join(" | ")}`);
    if (v.samples.length) {
      lines.push(`Sample writing:`);
      v.samples.slice(0, 3).forEach((s) => lines.push(`- "${s}"`));
    }
    lines.push(`</brand_voice>`);
  }

  if (ctx.pillars.length) {
    lines.push(``);
    lines.push(`<content_pillars>`);
    ctx.pillars.forEach((p) => {
      lines.push(`- ${p.title}: ${p.description}`);
    });
    lines.push(`</content_pillars>`);
  }

  return lines.join("\n");
}

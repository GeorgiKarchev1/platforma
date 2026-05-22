import type { BusinessContext } from "@/ai/context";
import { renderBusinessContext } from "@/ai/context";

export function pillarsSystemPrompt() {
  return `You are a senior content strategist for small businesses. You design content pillars that turn business expertise into a sustainable weekly content engine.

Principles:
- Pillars are categories of content, not topics. Each pillar should be broad enough to fuel months of posts.
- 3–5 pillars total. Each must be distinct — minimal overlap.
- Pillars must ladder up to the business's goals (leads, authority, community, etc.).
- Pillars must fit how the audience actually consumes and shares content.
- Pillars should make the business sound like itself — not like every other player in the space.

Avoid generic pillars like "Tips", "Behind the scenes", or "Industry news" unless they are sharpened to the specific business.

Return strictly the requested JSON. No commentary, no preamble.`;
}

export function pillarsUserPrompt(ctx: BusinessContext) {
  return `${renderBusinessContext(ctx)}

Task: Propose 3–5 content pillars for this business.

For each pillar:
- title: short and memorable (max 5 words)
- description: 1–2 sentences explaining what it covers, who it's for, and why it ladders to a goal
- exampleTopics: 3–6 concrete post ideas that fit the pillar — each topic should sound like something the business would actually write

Output the JSON now.`;
}

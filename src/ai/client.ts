import { openai } from "@ai-sdk/openai";
import { anthropic } from "@ai-sdk/anthropic";

/**
 * Provider abstraction. Two tiers:
 *  - FAST: cheap + quick (hooks, classification, single rewrites)
 *  - SMART: high quality (pillars, plans, long-form, voice match)
 *
 * Override the model via env (AI_MODEL_FAST / AI_MODEL_SMART) without code changes.
 */
type Tier = "fast" | "smart";

function pickProvider(modelId: string) {
  // Cheap heuristic: anthropic models start with `claude-`, OpenAI with `gpt-` / `o`.
  if (modelId.startsWith("claude")) return anthropic(modelId);
  return openai(modelId);
}

export function getModel(tier: Tier) {
  const fast = process.env.AI_MODEL_FAST ?? "gpt-4o-mini";
  const smart = process.env.AI_MODEL_SMART ?? "claude-sonnet-4-6";
  return pickProvider(tier === "fast" ? fast : smart);
}

export function modelId(tier: Tier) {
  return tier === "fast"
    ? process.env.AI_MODEL_FAST ?? "gpt-4o-mini"
    : process.env.AI_MODEL_SMART ?? "claude-sonnet-4-6";
}

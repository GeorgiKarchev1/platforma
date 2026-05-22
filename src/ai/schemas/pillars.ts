import { z } from "zod";

export const PillarsOutputSchema = z.object({
  pillars: z
    .array(
      z.object({
        title: z.string().min(2).max(60).describe("Short, distinctive name for this pillar"),
        description: z
          .string()
          .min(20)
          .max(280)
          .describe("One-sentence explanation of what this pillar covers and why it matters to the audience"),
        exampleTopics: z
          .array(z.string().min(3).max(120))
          .min(3)
          .max(6)
          .describe("3–6 specific post topics that fit this pillar"),
      })
    )
    .min(3)
    .max(5),
});

export type PillarsOutput = z.infer<typeof PillarsOutputSchema>;

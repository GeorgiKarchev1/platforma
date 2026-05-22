import { inngest } from "@/jobs/client";

/**
 * Beta scaffold: one placeholder function registered to prove the wire is hot.
 * Real jobs (transcribe, repurpose-all, weekly-plan) land in phase 3/4.
 */
export const placeholder = inngest.createFunction(
  {
    id: "placeholder",
    name: "Placeholder",
    triggers: [{ event: "ai/repurpose.requested" }],
  },
  async ({ event, step }) => {
    await step.run("ack", async () => {
      console.log("[inngest] received", event.name, event.data);
    });
    return { ok: true };
  }
);

export const functions = [placeholder];

import { Inngest } from "inngest";

/**
 * Single Inngest client. Define typed events with module augmentation
 * once we have real jobs to wire up; for the beta scaffold a plain
 * client is enough.
 */
export const inngest = new Inngest({ id: "karchx-content-os" });

export type AppEvents = {
  "ai/repurpose.requested": {
    name: "ai/repurpose.requested";
    data: { workspaceId: string; assetId: string; platforms: string[] };
  };
  "ai/weekly-plan.requested": {
    name: "ai/weekly-plan.requested";
    data: { workspaceId: string; weekOf: string };
  };
  "sources/transcribe.requested": {
    name: "sources/transcribe.requested";
    data: { workspaceId: string; sourceId: string };
  };
};

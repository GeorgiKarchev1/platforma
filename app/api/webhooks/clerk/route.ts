import { verifyWebhook } from "@clerk/nextjs/webhooks";
import type { NextRequest } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const evt = await verifyWebhook(req);
    const type = evt.type;

    if (type === "user.created" || type === "user.updated") {
      const u = evt.data;
      const email = u.email_addresses?.[0]?.email_address ?? "";
      const name = [u.first_name, u.last_name].filter(Boolean).join(" ") || null;
      await db.user.upsert({
        where: { id: u.id },
        update: { email, name, imageUrl: u.image_url ?? null },
        create: { id: u.id, email, name, imageUrl: u.image_url ?? null },
      });
    } else if (type === "user.deleted") {
      const id = evt.data.id;
      if (id) await db.user.delete({ where: { id } }).catch(() => null);
    }

    return new Response("ok", { status: 200 });
  } catch (err) {
    console.error("Clerk webhook error:", err);
    return new Response("invalid", { status: 400 });
  }
}

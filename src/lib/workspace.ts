import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { slugify } from "@/lib/utils";

/**
 * Ensure the user has at least one workspace, return the active one.
 * Beta = 1 workspace per user. Multi-workspace UI lands later.
 */
export async function requireWorkspace() {
  const user = await requireUser();

  const membership = await db.workspaceMember.findFirst({
    where: { userId: user.id },
    include: { workspace: { include: { business: true, brandVoice: true } } },
    orderBy: { createdAt: "asc" },
  });

  if (membership) return { user, workspace: membership.workspace };

  const baseName = user.name?.split(" ")[0]
    ? `${user.name.split(" ")[0]}'s workspace`
    : "My workspace";
  const slug = await uniqueSlug(slugify(baseName) || "workspace");

  const created = await db.workspace.create({
    data: {
      name: baseName,
      slug,
      ownerId: user.id,
      members: { create: { userId: user.id, role: "OWNER" } },
    },
    include: { business: true, brandVoice: true },
  });

  return { user, workspace: created };
}

/**
 * Like requireWorkspace, but redirects to onboarding if the business profile
 * isn't completed.
 */
export async function requireOnboardedWorkspace() {
  const { user, workspace } = await requireWorkspace();
  if (!workspace.business?.onboarded) redirect("/onboarding");
  return { user, workspace };
}

async function uniqueSlug(base: string) {
  let slug = base;
  let n = 1;
  while (await db.workspace.findUnique({ where: { slug } })) {
    n += 1;
    slug = `${base}-${n}`;
  }
  return slug;
}

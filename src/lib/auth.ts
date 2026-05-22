import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";

/**
 * Resolve the current Clerk user and ensure a User row exists in our DB.
 * Returns the DB user. Redirects to sign-in if unauthenticated.
 */
export async function requireUser() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const clerkUser = await currentUser();
  if (!clerkUser) redirect("/sign-in");

  const email = clerkUser.emailAddresses[0]?.emailAddress ?? "";
  const name =
    [clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(" ") || null;

  // Upsert: keep DB user in sync with Clerk on each request that needs it.
  // Cheap enough; Clerk webhook also covers this on user.created/updated.
  const user = await db.user.upsert({
    where: { id: userId },
    update: { email, name, imageUrl: clerkUser.imageUrl ?? null },
    create: { id: userId, email, name, imageUrl: clerkUser.imageUrl ?? null },
  });

  return user;
}

export async function optionalUser() {
  const { userId } = await auth();
  if (!userId) return null;
  return db.user.findUnique({ where: { id: userId } });
}

import { requireWorkspace } from "@/lib/workspace";
import { redirect } from "next/navigation";

export default async function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { workspace } = await requireWorkspace();

  // Already onboarded? skip straight to the dashboard.
  if (workspace.business?.onboarded) redirect("/dashboard");

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 glow-accent pointer-events-none opacity-60" aria-hidden />
      <div className="relative">{children}</div>
    </div>
  );
}

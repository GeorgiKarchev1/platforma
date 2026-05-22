import { requireOnboardedWorkspace } from "@/lib/workspace";
import { AppSidebar } from "@/components/app/sidebar";
import { AppTopbar } from "@/components/app/topbar";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { workspace } = await requireOnboardedWorkspace();

  return (
    <div className="min-h-screen flex">
      <AppSidebar workspaceName={workspace.name} />
      <div className="flex-1 flex flex-col min-w-0">
        <AppTopbar />
        <main className="flex-1 px-6 md:px-8 py-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

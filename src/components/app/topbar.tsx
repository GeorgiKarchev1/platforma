import { UserButton } from "@clerk/nextjs";

export function AppTopbar({ title }: { title?: string }) {
  return (
    <header className="h-14 border-b border-border bg-background/80 backdrop-blur-xl sticky top-0 z-30">
      <div className="h-full px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {title && (
            <h1 className="text-sm font-mono uppercase tracking-wider text-subtle-foreground">
              {title}
            </h1>
          )}
        </div>
        <div className="flex items-center gap-2">
          <UserButton
            appearance={{
              elements: {
                userButtonAvatarBox: "size-8",
              },
            }}
          />
        </div>
      </div>
    </header>
  );
}

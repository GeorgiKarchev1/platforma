"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Columns3,
  Lightbulb,
  Sparkles,
  CalendarRange,
  FileText,
  Upload,
  Settings,
  Building2,
  Mic,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  {
    section: "Plan",
    items: [
      { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { href: "/pillars", label: "Pillars", icon: Columns3 },
      { href: "/ideas", label: "Ideas", icon: Lightbulb },
      { href: "/hooks", label: "Hooks", icon: Sparkles },
      { href: "/plan", label: "Weekly plan", icon: CalendarRange },
    ],
  },
  {
    section: "Create",
    items: [
      { href: "/assets", label: "Content", icon: FileText },
      { href: "/sources", label: "Sources", icon: Upload },
    ],
  },
  {
    section: "Settings",
    items: [
      { href: "/settings/business", label: "Business", icon: Building2 },
      { href: "/settings/voice", label: "Brand voice", icon: Mic },
      { href: "/settings/workspace", label: "Workspace", icon: Settings },
    ],
  },
];

export function AppSidebar({ workspaceName }: { workspaceName: string }) {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-border bg-surface-muted/40">
      <div className="px-5 py-5 border-b border-border">
        <Link href="/dashboard" className="flex items-center gap-2 group">
          <span
            aria-hidden
            className="grid place-items-center size-7 rounded-lg bg-accent/15 border border-accent/30"
          >
            <span className="size-2 rounded-sm bg-accent shadow-[0_0_12px_rgb(124_92_255_/_0.7)]" />
          </span>
          <span className="font-semibold tracking-tight">KarchX</span>
        </Link>
        <div className="mt-4 rounded-xl border border-border bg-surface/60 px-3 py-2">
          <div className="text-[10px] font-mono uppercase tracking-wider text-subtle-foreground">
            Workspace
          </div>
          <div className="text-sm font-medium truncate">{workspaceName}</div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {NAV.map((group) => (
          <div key={group.section}>
            <div className="px-2 mb-2 text-[10px] font-mono uppercase tracking-wider text-subtle-foreground">
              {group.section}
            </div>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active =
                  pathname === item.href || pathname.startsWith(item.href + "/");
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-colors",
                        active
                          ? "bg-accent/15 text-foreground border border-accent/30"
                          : "text-muted-foreground hover:text-foreground hover:bg-surface-hover border border-transparent"
                      )}
                    >
                      <Icon className="size-4" />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="px-3 py-3 border-t border-border">
        <div className="rounded-xl border border-accent/30 bg-accent/10 p-3">
          <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-accent">
            <span className="size-1.5 rounded-full bg-accent" /> Beta
          </div>
          <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
            You&apos;re running an early beta. Expect rough edges.
          </p>
        </div>
      </div>
    </aside>
  );
}

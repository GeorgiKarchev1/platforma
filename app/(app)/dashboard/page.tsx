import Link from "next/link";
import { ArrowRight, Sparkles, Columns3, CalendarRange, Lightbulb } from "lucide-react";
import { requireOnboardedWorkspace } from "@/lib/workspace";
import { db } from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const { user, workspace } = await requireOnboardedWorkspace();

  const [pillarCount, ideaCount, assetCount, lastPlan] = await Promise.all([
    db.contentPillar.count({ where: { workspaceId: workspace.id, archived: false } }),
    db.contentIdea.count({ where: { workspaceId: workspace.id } }),
    db.contentAsset.count({ where: { workspaceId: workspace.id } }),
    db.weeklyPlan.findFirst({
      where: { workspaceId: workspace.id },
      orderBy: { weekOf: "desc" },
    }),
  ]);

  const firstName = user.name?.split(" ")[0] ?? "there";

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-mono uppercase tracking-wider text-subtle-foreground">
          {workspace.name}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Welcome back, {firstName}.
        </h1>
        <p className="mt-2 text-muted-foreground">
          Here&apos;s where your content system stands today.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat label="Pillars" value={pillarCount} href="/pillars" icon={<Columns3 className="size-4" />} />
        <Stat label="Ideas" value={ideaCount} href="/ideas" icon={<Lightbulb className="size-4" />} />
        <Stat label="Assets" value={assetCount} href="/assets" icon={<Sparkles className="size-4" />} />
        <Stat
          label="This week's plan"
          value={lastPlan ? "Ready" : "—"}
          href="/plan"
          icon={<CalendarRange className="size-4" />}
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Get started</CardTitle>
            <CardDescription>
              Build out your content system in three quick steps.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Step
              n={1}
              done={pillarCount > 0}
              title="Generate your content pillars"
              body="3–5 strategic pillars based on your business."
              href="/pillars"
            />
            <Step
              n={2}
              done={ideaCount >= 5}
              title="Generate this week's ideas"
              body="A fresh batch of post angles for the next 7 days."
              href="/ideas"
            />
            <Step
              n={3}
              done={!!lastPlan}
              title="Build your weekly plan"
              body="Schedule ideas across the week and platforms."
              href="/plan"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tips</CardTitle>
            <CardDescription>Get more out of KarchX.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>
              Tighten your <Link href="/settings/voice" className="text-accent hover:underline">brand voice</Link> for outputs that sound more like you.
            </p>
            <p>
              Drop in a transcript or video on <Link href="/sources" className="text-accent hover:underline">Sources</Link> to repurpose existing material.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  href,
  icon,
}: {
  label: string;
  value: number | string;
  href: string;
  icon: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group rounded-2xl border border-border bg-surface/40 p-5 hover:border-accent/40 transition-colors"
    >
      <div className="flex items-center justify-between text-subtle-foreground">
        <span className="text-xs font-mono uppercase tracking-wider">{label}</span>
        <span className="text-accent">{icon}</span>
      </div>
      <div className="mt-3 text-3xl font-semibold tracking-tight">{value}</div>
      <div className="mt-2 flex items-center text-xs text-muted-foreground group-hover:text-foreground">
        Open <ArrowRight className="ml-1 size-3 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}

function Step({
  n,
  done,
  title,
  body,
  href,
}: {
  n: number;
  done: boolean;
  title: string;
  body: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-4 rounded-xl border border-border bg-surface-muted/40 px-4 py-3 hover:border-border-bright transition-colors"
    >
      <div
        className={
          done
            ? "size-8 grid place-items-center rounded-full bg-success/15 text-success border border-success/30 text-sm font-mono"
            : "size-8 grid place-items-center rounded-full bg-surface text-muted-foreground border border-border-bright text-sm font-mono"
        }
      >
        {done ? "✓" : n}
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-medium text-sm">{title}</div>
        <div className="text-xs text-muted-foreground truncate">{body}</div>
      </div>
      <ArrowRight className="size-4 text-subtle-foreground" />
    </Link>
  );
}

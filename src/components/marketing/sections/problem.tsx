import { Clock, FileX, Users } from "lucide-react";

export function Problem() {
  return (
    <section className="py-28 md:py-36">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <p className="text-xs font-mono uppercase tracking-[0.18em] text-subtle-foreground">
          The problem
        </p>
        <h2 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight">
          You don&apos;t need more content tools.
          <br />
          <span className="text-muted-foreground">You need a system.</span>
        </h2>
        <div className="mx-auto mt-6 max-w-2xl text-muted-foreground leading-relaxed text-[15px]">
          <p>
            Most small businesses don&apos;t post consistently — not because they
            don&apos;t have things to say, but because the work piles up before it
            ever gets published.
          </p>
          <p className="mt-4">
            You sit down to &ldquo;do content,&rdquo; and somehow it eats your whole
            afternoon. You stare at a blank doc. You write a post, second-guess it,
            save it as a draft, and never publish. Next week, same thing.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-4">
          <PainCard
            icon={<FileX className="size-5" />}
            title="You don't know what to post"
            body="Every week feels like starting from zero. The blank doc wins."
          />
          <PainCard
            icon={<Clock className="size-5" />}
            title="You write the same idea five times"
            body="And still don't know how to phrase it for LinkedIn vs. Instagram vs. a YouTube hook."
          />
          <PainCard
            icon={<Users className="size-5" />}
            title="You can't afford a content team"
            body="And you shouldn't have to. You need a system, not a payroll line."
          />
        </div>
      </div>
    </section>
  );
}

function PainCard({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface/40 p-6 text-left transition-colors hover:border-border-bright">
      <div className="size-10 grid place-items-center rounded-xl bg-danger/10 text-danger border border-danger/20">
        {icon}
      </div>
      <h3 className="mt-5 font-semibold text-lg leading-snug">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{body}</p>
    </div>
  );
}

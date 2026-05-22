import Link from "next/link";

export function MarketingFooter() {
  return (
    <footer className="border-t border-border mt-32">
      <div className="mx-auto max-w-6xl px-6 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span
              aria-hidden
              className="grid place-items-center size-7 rounded-lg bg-accent/15 border border-accent/30"
            >
              <span className="size-2 rounded-sm bg-accent" />
            </span>
            <span className="font-semibold tracking-tight">KarchX</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-sm">
            The AI content operating system for small businesses. Know what to post, create it faster, stay consistent — without a content team.
          </p>
        </div>
        <FooterCol
          title="Product"
          links={[
            { href: "#how", label: "How it works" },
            { href: "#features", label: "Features" },
            { href: "#different", label: "Why KarchX" },
            { href: "#faq", label: "FAQ" },
          ]}
        />
        <FooterCol
          title="Company"
          links={[
            { href: "/sign-up", label: "Start free" },
            { href: "/sign-in", label: "Sign in" },
            { href: "mailto:hello@karchx.com", label: "Contact" },
          ]}
        />
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-6 flex items-center justify-between text-xs text-subtle-foreground">
          <span>© {new Date().getFullYear()} KarchX</span>
          <span className="font-mono uppercase tracking-wider">beta</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h4 className="text-xs font-mono uppercase tracking-wider text-subtle-foreground mb-3">
        {title}
      </h4>
      <ul className="space-y-2 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-muted-foreground hover:text-foreground transition-colors">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

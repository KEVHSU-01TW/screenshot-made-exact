import { createFileRoute } from "@tanstack/react-router";
import { Hourglass } from "lucide-react";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteLogo } from "@/components/SiteLogo";
import { AccountControls } from "@/integrations/auth/auth-controls";
import { lovable } from "@/integrations/lovable-client";
import { APP_LOCALE } from "@/lib/locale";
import { requireSession } from "@/lib/requireSession";

export const Route = createFileRoute("/app")({
  beforeLoad: ({ context }) => {
    requireSession(context.session);
  },
  head: () => ({
    meta: [
      { title: "Dashboard 儀表板 — Flight Price Notifier" },
      { name: "description", content: "你的航線追蹤儀表板。Your Flight Price Notifier dashboard." },
      { property: "og:title", content: "Dashboard 儀表板 — Flight Price Notifier" },
      {
        property: "og:description",
        content: "你的航線追蹤儀表板。Your Flight Price Notifier dashboard.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AppShell,
});

function AppShell() {
  const { data: session } = lovable.auth.useSession();
  const user = session?.user;
  const who = user?.email || user?.name || "there";

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-20 border-b bg-background/75 backdrop-blur-md">
        <div className="mx-auto grid min-h-16 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:px-6">
          <SiteLogo />
          <AccountControls locale={APP_LOCALE} />
        </div>
      </header>

      <main className="backdrop-aurora flex-1">
        <div className="animate-rise-in mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
          <h1 className="text-3xl font-bold tracking-tight break-words sm:text-4xl">Hi {who}</h1>

          <div className="shadow-card mt-10 rounded-2xl border bg-card p-6 sm:p-10">
            <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-primary-glow">
              <Hourglass className="size-6" aria-hidden="true" />
            </span>
            <p className="mt-6 text-xl leading-relaxed font-semibold text-card-foreground">
              你的航線追蹤儀表板即將上線 — 下一個里程碑會加上訂閱航線的功能。
            </p>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Your dashboard is coming soon. Route-subscription will be added in the next
              milestone.
            </p>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

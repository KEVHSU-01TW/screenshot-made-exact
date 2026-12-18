import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BellRing, CalendarX2, CircleAlert, Radar } from "lucide-react";

import { FeatureCard } from "@/components/FeatureCard";
import { PriceAlertPreview } from "@/components/PriceAlertPreview";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteLogo } from "@/components/SiteLogo";
import { SignInButtons } from "@/integrations/auth/auth-controls";
import { lovable } from "@/integrations/lovable-client";
import { APP_LOCALE } from "@/lib/locale";

type LandingSearch = {
  // Set when a sign-in did not complete and the visitor was sent back here.
  error?: string;
  error_description?: string;
};

const TITLE = "Flight Price Notifier 機票降價通知 — 降到目標價就寄信給你";
const DESCRIPTION =
  "設定航線與目標價，機票降價就通知你。持續監控台北出發的熱門航線，票價低於你的目標價就寄 email 提醒。";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): LandingSearch => {
    const result: LandingSearch = {};
    const error = search["error"];
    const description = search["error_description"];
    if (typeof error === "string" && error !== "") result.error = error;
    if (typeof description === "string" && description !== "") {
      result.error_description = description;
    }
    return result;
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const FEATURES = [
  {
    icon: Radar,
    title: "盯緊熱門航線",
    subtitle: "Always-on route watching",
    description: "持續監控台北出發的熱門航線（東京、首爾），自動抓最低票價。",
  },
  {
    icon: BellRing,
    title: "達標自動通知",
    subtitle: "Target-price email alerts",
    description: "低於你設定的目標價，就寄 email 提醒你，附上立即訂購連結。",
  },
  {
    icon: CalendarX2,
    title: "隨時取消",
    subtitle: "Cancel anytime",
    description: "月訂閱制，不想用隨時停，沒有綁約。",
  },
];

const dashboardLinkClass =
  "bg-gradient-brand shadow-glow inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium text-primary-foreground transition-all hover:brightness-115";

function Index() {
  const { data: session } = lovable.auth.useSession();
  const { error, error_description: errorDescription } = Route.useSearch();
  const signedIn = Boolean(session?.user);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-20 border-b bg-background/75 backdrop-blur-md">
        <div className="mx-auto grid h-16 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 sm:px-6">
          <SiteLogo />
          {signedIn ? (
            <Link to="/app" className={`${dashboardLinkClass} h-10 px-4 text-sm`}>
              Dashboard / 儀表板
            </Link>
          ) : (
            <SignInButtons
              callbackURL="/app"
              errorCallbackURL="/"
              locale={APP_LOCALE}
              showSignUp={false}
            />
          )}
        </div>
      </header>

      <main className="flex-1">
        {error !== undefined && (
          <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
            <div
              role="alert"
              className="flex flex-col gap-4 rounded-xl border border-destructive/40 bg-card p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 gap-3">
                <CircleAlert className="mt-0.5 size-5 shrink-0 text-destructive" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-medium">登入沒有完成，請再試一次。</p>
                  <p className="text-sm text-muted-foreground">
                    {errorDescription ?? "Sign-in did not complete. Please try again."}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <SignInButtons
                  callbackURL="/app"
                  errorCallbackURL="/"
                  locale={APP_LOCALE}
                  showSignUp={false}
                />
                <Link
                  to="/"
                  search={{}}
                  className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                  關閉 / Dismiss
                </Link>
              </div>
            </div>
          </div>
        )}

        <section className="backdrop-aurora relative overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div className="animate-rise-in text-center lg:text-left">
              <p className="inline-flex items-center rounded-full border bg-card/60 px-4 py-1.5 text-sm text-primary-glow">
                機票降價通知 · 台北出發
              </p>
              <h1 className="text-gradient-brand mt-6 text-5xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
                Flight Price Notifier
              </h1>
              <p className="mt-6 text-2xl font-semibold text-balance text-foreground sm:text-3xl">
                設定航線與目標價，機票降價就通知你
              </p>
              <p className="mt-3 text-lg text-muted-foreground">
                Set a route and a target price — we email you when the fare drops.
              </p>
              <div className="mt-10 flex justify-center lg:justify-start">
                {signedIn ? (
                  <Link to="/app" className={`${dashboardLinkClass} h-12 px-6 text-base`}>
                    前往儀表板 / Open dashboard
                    <ArrowRight className="size-5" aria-hidden="true" />
                  </Link>
                ) : (
                  <SignInButtons
                    callbackURL="/app"
                    errorCallbackURL="/"
                    locale={APP_LOCALE}
                    size="lg"
                    className="flex flex-wrap items-center justify-center gap-3 lg:justify-start"
                  />
                )}
              </div>
            </div>

            <div className="animate-rise-in [animation-delay:150ms]">
              <PriceAlertPreview />
            </div>
          </div>
        </section>

        <section aria-labelledby="features-heading" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="reveal-on-scroll mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium tracking-widest text-primary-glow uppercase">
              Features
            </p>
            <h2 id="features-heading" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              功能特色
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {FEATURES.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

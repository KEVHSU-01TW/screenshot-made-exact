import { BellRing, Plane } from "lucide-react";

// An illustration of the alert email, with example figures only.
export function PriceAlertPreview() {
  return (
    <div className="shadow-card relative mx-auto w-full max-w-md rounded-2xl border bg-card/80 p-6 text-left backdrop-blur-md">
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-medium text-primary-glow">
          <BellRing className="size-3.5" aria-hidden="true" />
          降價通知範例 · Example alert
        </span>
        <span className="text-xs text-muted-foreground">Email</span>
      </div>

      <div className="mt-6 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4">
        <div>
          <p className="text-3xl font-semibold tracking-tight">TPE</p>
          <p className="text-sm text-muted-foreground">台北</p>
        </div>
        <div className="flex items-center gap-2 text-primary-glow">
          <span className="h-px flex-1 bg-border" />
          <Plane className="size-5 shrink-0" aria-hidden="true" />
          <span className="h-px flex-1 bg-border" />
        </div>
        <div className="text-right">
          <p className="text-3xl font-semibold tracking-tight">NRT</p>
          <p className="text-sm text-muted-foreground">東京</p>
        </div>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-xl border bg-background/60 p-4">
          <dt className="text-xs text-muted-foreground">目標價 Target</dt>
          <dd className="mt-1 text-lg font-semibold">NT$8,000</dd>
        </div>
        <div className="rounded-xl border border-success/40 bg-background/60 p-4">
          <dt className="text-xs text-muted-foreground">目前最低 Lowest now</dt>
          <dd className="mt-1 text-lg font-semibold text-success">NT$7,460</dd>
        </div>
      </dl>

      <p className="mt-4 text-sm text-muted-foreground">
        票價已低於你的目標價，我們會立刻寄信通知你。
      </p>
    </div>
  );
}

import { Link } from "@tanstack/react-router";
import { Plane } from "lucide-react";

export function SiteLogo() {
  return (
    <Link to="/" className="flex min-w-0 items-center gap-2.5">
      <span className="bg-gradient-brand shadow-glow flex size-9 shrink-0 items-center justify-center rounded-lg text-primary-foreground">
        <Plane className="size-5" aria-hidden="true" />
      </span>
      <span className="truncate text-base font-semibold tracking-tight text-foreground">
        Flight Price Notifier
      </span>
    </Link>
  );
}

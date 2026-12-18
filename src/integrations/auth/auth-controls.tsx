// Created by the Lovable Auth integration. Restyle these controls in this
// file to fit the app, and render them wherever the app needs them. Keep each
// lovable.auth call written inside its button's onClick, before any await, so
// the browser allows its popup.
import { useRouter } from "@tanstack/react-router";
import { UserRound } from "lucide-react";
import { useState, type ReactElement } from "react";

import { lovable } from "@/integrations/lovable-client";

const baseClass =
  "inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg font-medium transition-all focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";
const sizeClass = {
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};
const primaryClass =
  "bg-gradient-brand shadow-glow text-primary-foreground hover:brightness-115 active:brightness-95";
const outlineClass = "border border-input bg-background/40 text-foreground hover:bg-accent";
const quietClass = "text-muted-foreground hover:bg-accent hover:text-foreground";

type AuthOutcome = Promise<{ error: Error | null }>;

// Shows a failed sign-in, sign-up or sign-out, and reloads the route data
// after one that succeeded.
function useSettle(setError: (message: string | null) => void): (pending: AuthOutcome) => void {
  const router = useRouter();
  const settle = async (pending: AuthOutcome): Promise<void> => {
    const result = await pending;
    if (result.error !== null) {
      setError(result.error.message);
      return;
    }
    setError(null);
    await router.invalidate();
  };
  return (pending) => {
    void settle(pending);
  };
}

type SignInButtonsProps = {
  // The app page to land on after signing in.
  callbackURL?: string;
  // The route that shows these controls, where a failed sign-in returns.
  errorCallbackURL?: string;
  // The app's language, passed on to the hosted pages.
  locale: string | string[];
  // Leave Create account out where only Sign in fits, such as the header.
  showSignUp?: boolean;
  size?: "md" | "lg";
  className?: string;
};

// Sign in and Sign up for signed-out visitors. Both open the hosted pages
// without loginMethod or loginHint, so visitors pick their sign-in method
// there. With both shown, Sign up leads.
export function SignInButtons({
  callbackURL = "/",
  errorCallbackURL = "/",
  locale,
  showSignUp = true,
  size = "md",
  className = "flex flex-wrap items-center gap-3",
}: SignInButtonsProps): ReactElement {
  const [error, setError] = useState<string | null>(null);
  const settle = useSettle(setError);
  const options = { callbackURL, errorCallbackURL, locale };

  return (
    <div className={className}>
      {showSignUp && (
        <button
          type="button"
          className={`${baseClass} ${sizeClass[size]} ${primaryClass}`}
          onClick={() => {
            settle(lovable.auth.signUp(options));
          }}
        >
          Sign up / 註冊
        </button>
      )}
      <button
        type="button"
        className={`${baseClass} ${sizeClass[size]} ${showSignUp ? outlineClass : primaryClass}`}
        onClick={() => {
          settle(lovable.auth.signIn(options));
        }}
      >
        Sign in / 登入
      </button>
      {error !== null && (
        <p role="alert" className="w-full text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

type AccountControlsProps = {
  // The app's language, passed on to the hosted account page.
  locale: string | string[];
  className?: string;
};

// The signed-in user with Manage account and Sign out. Renders nothing while
// signed out.
export function AccountControls({
  locale,
  className = "flex min-w-0 flex-wrap items-center justify-end gap-2",
}: AccountControlsProps): ReactElement | null {
  const { data: session } = lovable.auth.useSession();
  const [error, setError] = useState<string | null>(null);
  const settle = useSettle(setError);
  const user = session?.user;
  if (!user) return null;

  return (
    <div className={className}>
      {user.image && (
        <img src={user.image} alt="" className="size-8 shrink-0 rounded-full object-cover" />
      )}
      <span className="hidden max-w-48 truncate text-sm text-muted-foreground md:inline">
        {user.email || user.name || "Signed in"}
      </span>
      <button
        type="button"
        className={`${baseClass} ${sizeClass.md} ${quietClass} max-sm:px-2`}
        onClick={() => {
          const result = lovable.auth.openAccount({ locale });
          setError(result.error?.message ?? null);
        }}
      >
        <UserRound className="size-5 sm:hidden" aria-hidden="true" />
        <span className="max-sm:sr-only">Account / 帳號</span>
      </button>
      <button
        type="button"
        className={`${baseClass} ${sizeClass.md} ${outlineClass} max-sm:px-3`}
        onClick={() => {
          settle(lovable.auth.signOut({ callbackURL: "/" }));
        }}
      >
        Sign Out<span className="max-sm:hidden">&nbsp;/ 登出</span>
      </button>
      {error !== null && (
        <p role="alert" className="w-full text-right text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

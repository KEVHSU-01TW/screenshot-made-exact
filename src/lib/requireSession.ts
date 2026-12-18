import { redirect } from "@tanstack/react-router";

// Route guard for signed-in pages: visitors without a session go back to the landing page.
export function requireSession(session: unknown): void {
  if (!session) {
    throw redirect({ to: "/" });
  }
}

import { isRedirect } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { requireSession } from "@/lib/requireSession";

describe("requireSession", () => {
  it("sends a signed-out visitor to the landing page", () => {
    let thrown: unknown;
    try {
      requireSession(null);
    } catch (error) {
      thrown = error;
    }

    expect(isRedirect(thrown)).toBe(true);
    expect((thrown as { options: { to: string } }).options.to).toBe("/");
  });

  it("lets a signed-in user through", () => {
    expect(() => requireSession({ user: { id: "user-1" } })).not.toThrow();
  });
});

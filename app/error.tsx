"use client";

import { useEffect } from "react";
import { Placeholder } from "@/components/ui/Placeholder";

/**
 * Root error boundary. This is the "in case of errors" safety net: Next.js
 * renders it INSIDE the nearest layout, so app/layout.tsx's Header (and the
 * logo mark that always links back to "/") stays mounted through a crash —
 * only a global-error.tsx (none exists here) would replace the whole shell.
 * Reuses Placeholder, same as not-found.tsx, so a crash looks branded rather
 * than like Next.js's default error screen.
 */
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // The one deliberate console call: surfaces the crash (and its digest,
    // which matches the server log) in the browser console for debugging.
    console.error(error);
  }, [error]);

  return (
    <Placeholder
      eyebrow="Something Went Wrong"
      title="That didn't load right."
      body="Nothing on your end went wrong. Try again, head back home, or give the shop a call and we'll get you sorted."
      retry={{ label: "Try again", onRetry: reset }}
    />
  );
}
